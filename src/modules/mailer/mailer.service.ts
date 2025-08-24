import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailerService implements OnModuleInit {
  private readonly logger = new Logger(MailerService.name);
  private transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  async onModuleInit() {
    try {
      await this.transporter.verify();
      this.logger.log('SMTP listo ✅');
    } catch (e) {
      this.logger.error('SMTP NO disponible ❌', e.message);
    }
  }

  async sendCredentials(to: string, plainPassword: string) {
    try {
      const info = await this.transporter.sendMail({
        from: process.env.SMTP_FROM || 'no-reply@baldecash.local',
        to,
        subject: 'Tus credenciales de acceso',
        text: `¡Bienvenido! Estas son tus credenciales:\nEmail: ${to}\nPassword: ${plainPassword}\n\nPor seguridad, cámbiala al ingresar.`,
        html: `<p>¡Bienvenido!</p>
<p><b>Email:</b> ${to}<br/><b>Password:</b> ${plainPassword}</p>
<p>Por seguridad, cámbiala al ingresar.</p>`,
      });

      this.logger.log(`Mail enviado a ${to} (id: ${info.messageId})`);

      const url = nodemailer.getTestMessageUrl(info);
      if (url) this.logger.log(`Preview URL: ${url}`);
    } catch (e) {
      this.logger.error(`No se pudo enviar correo a ${to}`, e.stack);
    }
  }
}
