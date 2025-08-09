import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

export async function seed() {
  // Create default client if not exists
  const clientKey = 'default-client-key';
  const clientName = 'Default Client';

  const existingClient = await prisma.client.findUnique({
    where: { client_key: clientKey },
  });

  if (!existingClient) {
    await prisma.client.create({
      data: {
        client_key: clientKey,
        name: clientName,
      },
    });
    console.log('Default client created');
  } else {
    console.log('Default client already exists');
  }

  // Create admin user if not exists
  const password = 'admin';
  const hashed = await bcrypt.hash(password, 10);

  const existingUser = await prisma.user.findUnique({
    where: { username: 'admin' },
  });

  if (!existingUser) {
    await prisma.user.create({
      data: {
        username: 'admin',
        password: hashed,
      },
    });
    console.log('Admin user created');
  } else {
    console.log('Admin user already exists');
  }
}

seed()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => {
    prisma.$disconnect();
  });
