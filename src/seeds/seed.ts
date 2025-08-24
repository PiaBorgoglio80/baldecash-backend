import 'reflect-metadata';
import dataSource from '../data-source';
import { User } from '../modules/users/user.entity';
import * as bcrypt from 'bcryptjs';
import { faker } from '@faker-js/faker';

async function run() {
  await dataSource.initialize();
  const repo = dataSource.getRepository(User);

  // Admin fijo (si no existe)
  const adminEmail = 'admin@baldecash.test';
  const adminExists = await repo.findOne({ where: { email: adminEmail } });
  if (!adminExists) {
    const admin = repo.create({
      firstName: 'Admin',
      lastName: 'Principal',
      email: adminEmail,
      password: await bcrypt.hash('Admin123!', 10),
      role: 'ADMIN',
    });
    await repo.save(admin);
  }

  // 100 usuarios de demo
  for (let i = 0; i < 100; i++) {
    const first = faker.person.firstName();
    const last = faker.person.lastName();
    const email = (
      `${first}.${last}.${i}@example.com`
    ).toLowerCase().replace(/[^a-z0-9.@]/g, '');

    const user = repo.create({
      firstName: first,
      lastName: last,
      email,
      password: await bcrypt.hash('Password123!', 10),
      role: Math.random() < 0.8 ? 'REVIEWER' : 'ADMIN',
    });
    await repo.save(user);
  }

  await dataSource.destroy();
  console.log('✅ Seed completado: admin + 100 usuarios');
}

run().catch(async (e) => {
  console.error(e);
  try { await dataSource.destroy(); } catch {}
  process.exit(1);
});
