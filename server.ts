import Fastify from 'fastify';
import { Type } from '@sinclair/typebox';
import { prisma } from './lib/prisma';

const fastify = Fastify();

fastify.get('/users', async (request, reply) => {
  const users = await prisma.user.findMany({ include: { posts: true } });
  return users;
});

// Buscar user por id
fastify.get('/users/:id', {
  schema: {
    params: Type.Object({ id: Type.String() })
  }
}, async (request, reply) => {
  const { id } = request.params as { id: string };
  const user = await prisma.user.findUnique({ where: { id: Number(id) }, include: { posts: true } });
  if (!user) return reply.code(404).send({ error: 'User not found' });
  return user;
});

// Buscar post por id
fastify.get('/posts/:id', {
  schema: {
    params: Type.Object({ id: Type.String() })
  }
}, async (request, reply) => {
  const { id } = request.params as { id: string };
  const post = await prisma.post.findUnique({ where: { id: Number(id) } });
  if (!post) return reply.code(404).send({ error: 'Post not found' });
  return post;
});

// Buscar todos os posts de um user por iduser
fastify.get('/users/:id/posts', {
  schema: {
    params: Type.Object({ id: Type.String() })
  }
}, async (request, reply) => {
  const { id } = request.params as { id: string };
  const posts = await prisma.post.findMany({ where: { userId: Number(id) } });
  return posts;
});

// Cadastrar um user
fastify.post('/users', {
  schema: {
    body: Type.Object({
      name: Type.String(),
      email: Type.String(),
      posts: Type.Optional(Type.Array(Type.Object({
        title: Type.String(),
        content: Type.Optional(Type.String())
      })))
    })
  }
}, async (request, reply) => {
  const { name, email, posts } = request.body as any;
  const user = await prisma.user.create({
    data: {
      name,
      email,
      posts: posts ? { create: posts } : undefined
    },
    include: { posts: true }
  });
  return user;
});

// Atualizar um user
fastify.put('/users/:id', {
  schema: {
    params: Type.Object({ id: Type.String() }),
    body: Type.Object({
      name: Type.Optional(Type.String()),
      email: Type.Optional(Type.String())
    })
  }
}, async (request, reply) => {
  const { id } = request.params as { id: string };
  const { name, email } = request.body as any;
  try {
    const user = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email }
    });
    return user;
  } catch (e) {
    return reply.code(404).send({ error: 'User not found' });
  }
});

// Deletar um user e seus posts
fastify.delete('/users/:id', {
  schema: {
    params: Type.Object({ id: Type.String() })
  }
}, async (request, reply) => {
  const { id } = request.params as { id: string };
  try {
    // Deleta posts primeiro (caso não tenha cascade)
    await prisma.post.deleteMany({ where: { userId: Number(id) } });
    await prisma.user.delete({ where: { id: Number(id) } });
    return { message: 'User and posts deleted' };
  } catch (e) {
    return reply.code(404).send({ error: 'User not found' });
  }
});

// Deletar um post específico
fastify.delete('/posts/:id', {
  schema: {
    params: Type.Object({ id: Type.String() })
  }
}, async (request, reply) => {
  const { id } = request.params as { id: string };
  try {
    await prisma.post.delete({ where: { id: Number(id) } });
    return { message: 'Post deleted' };
  } catch (e) {
    return reply.code(404).send({ error: 'Post not found' });
  }
});

fastify.listen({ port: 3000 }, (err, address) => {
  if (err) throw err;
  console.log(`Server listening at ${address}`);
});
