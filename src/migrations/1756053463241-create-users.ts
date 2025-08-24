import { MigrationInterface, QueryRunner, Table } from 'typeorm';

export class CreateUsers1730000000000 implements MigrationInterface {
  public async up(qr: QueryRunner): Promise<void> {
    await qr.createTable(new Table({
      name: 'users',
      columns: [
        { name: 'id', type: 'int', isPrimary: true, isGenerated: true, generationStrategy: 'increment' },
        { name: 'firstName', type: 'varchar', length: '100' },
        { name: 'lastName', type: 'varchar', length: '100' },
        { name: 'email', type: 'varchar', isUnique: true },
        { name: 'password', type: 'varchar' },
        { name: 'role', type: 'enum', enum: ['ADMIN','REVIEWER'], default: "'REVIEWER'" },
        { name: 'createdAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP' },
        { name: 'updatedAt', type: 'timestamp', default: 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' },
        { name: 'deletedAt', type: 'timestamp', isNullable: true },
      ],
    }));
  }

  public async down(qr: QueryRunner): Promise<void> {
    await qr.dropTable('users');
  }
}

