import { prisma } from "./lib/prisma";

async function main() {
  // Create a new user with a post
  const comando2 = {
    data: {
      name: "Alice2",
      email: "alice2@prisma.io",
      posts: {
        create: [
          {
            title: "Hello World",
            content: "This is my first post!"
          },
          {
            title: "primeiro",
            content: "qualquer coisa"
          },
          {
            title: "segundo",
            content: "qualquer coisa 2"
          }
        ],
      },
    },
    include: {
      posts: true,
    },
  };
  const user = await prisma.user.create(comando2);
  console.log("Created user:", user);

  // Fetch all users with their posts
  const allUsers = await prisma.user.findMany({
    include: {
      posts: true,
    },
  });
  console.log("All users:", JSON.stringify(allUsers, null, 2));
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });