# Exemplos de payload para cada rota Fastify

## 1. Buscar user por id
- **GET** `/users/1`
- **Resposta:**
```json
{
  "id": 1,
  "name": "Alice2",
  "email": "alice2@prisma.io",
  "posts": [
    { "id": 1, "title": "Hello World", ... },
    ...
  ]
}
```

## 2. Buscar post por id
- **GET** `/posts/1`
- **Resposta:**
```json
{
  "id": 1,
  "title": "Hello World",
  "content": "This is my first post!",
  "userId": 1
}
```

## 3. Buscar todos os posts de um user
- **GET** `/users/1/posts`
- **Resposta:**
```json
[
  { "id": 1, "title": "Hello World", ... },
  { "id": 2, "title": "primeiro", ... }
]
```

## 4. Cadastrar um user
- **POST** `/users`
- **Payload:**
```json
{
  "name": "Bob",
  "email": "bob@prisma.io",
  "posts": [
    { "title": "Primeiro post", "content": "Conteúdo" }
  ]
}
```
- **Resposta:**
```json
{
  "id": 2,
  "name": "Bob",
  "email": "bob@prisma.io",
  "posts": [
    { "id": 4, "title": "Primeiro post", ... }
  ]
}
```

## 5. Atualizar um user
- **PUT** `/users/1`
- **Payload:**
```json
{
  "name": "Alice Atualizada",
  "email": "alice2@prisma.io"
}
```
- **Resposta:**
```json
{
  "id": 1,
  "name": "Alice Atualizada",
  "email": "alice2@prisma.io"
}
```

## 6. Deletar um user e seus posts
- **DELETE** `/users/1`
- **Resposta:**
```json
{ "message": "User and posts deleted" }
```

## 7. Deletar um post específico
- **DELETE** `/posts/1`
- **Resposta:**
```json
{ "message": "Post deleted" }
```
