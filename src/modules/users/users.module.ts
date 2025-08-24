import { Module, MiddlewareConsumer, NestModule, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './user.entity';
import { MailerModule } from '../mailer/mailer.module';
import { AuthHeaderMiddleware } from '../../common/middleware/auth-header.middleware';

@Module({
  imports: [TypeOrmModule.forFeature([User]), MailerModule],
  providers: [UsersService],
  controllers: [UsersController],
  exports: [TypeOrmModule, UsersService],
})
export class UsersModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthHeaderMiddleware)
      .forRoutes({ path: 'users', method: RequestMethod.ALL }); 
  }
}

