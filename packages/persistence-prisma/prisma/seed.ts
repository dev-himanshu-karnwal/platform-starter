import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { ROLES } from '@platform/constants';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@platform.dev' },
    update: {},
    create: {
      email: 'admin@platform.dev',
      name: 'Platform Admin',
      role: ROLES.SUPER_ADMIN,
      passwordHash,
      isActive: true,
    },
  });

  const user = await prisma.user.upsert({
    where: { email: 'user@platform.dev' },
    update: {},
    create: {
      email: 'user@platform.dev',
      name: 'Demo User',
      role: ROLES.USER,
      passwordHash,
      isActive: true,
    },
  });

  console.log('Seeded users:', { admin: admin.email, user: user.email });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
