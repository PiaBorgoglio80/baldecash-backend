import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from './user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { MailerService } from '../mailer/mailer.service';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>,
private mailer: MailerService,
) {}

  findAll() {
    return this.repo.find({
      select: ['id','firstName','lastName','email','role','createdAt'],
      withDeleted: false,
      order: { id: 'ASC' },
    });
  }

  async create(dto: CreateUserDto) {
  const exists = await this.repo.findOne({ where: { email: dto.email } });
  if (exists) throw new ConflictException('Email already in use');

  const plain = dto.password;                    
  const hash = await bcrypt.hash(dto.password, 10);
  const saved = await this.repo.save(this.repo.create({ ...dto, password: hash }));

  this.mailer.sendCredentials(saved.email, plain).catch(() => {});
  const { password, ...safe } = saved as any;
  return safe;
}

  async update(id: number, dto: UpdateUserDto) {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    if (dto.email) {
      const taken = await this.repo.findOne({ where: { email: dto.email, id: Not(id) } });
      if (taken) throw new ConflictException('Email already in use');
    }

    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 10);
    }

    Object.assign(user, dto);
    const saved = await this.repo.save(user);
    const { password, ...safe } = saved as any;
    return safe;
  }

  async remove(id: number) {
    const res = await this.repo.softDelete(id);
    if (!res.affected) throw new NotFoundException('User not found');
    return { ok: true };
  }

  async findByEmail(email: string) {
  return this.repo.findOne({ where: { email } });
}

}
