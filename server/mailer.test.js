// @vitest-environment node
import { describe, it, expect, beforeAll, vi } from 'vitest';

const sendMail = vi.fn().mockResolvedValue({ messageId: 'test' });
const createTransport = vi.fn().mockReturnValue({ sendMail });

vi.mock('nodemailer', () => ({
  default: { createTransport: (...args) => createTransport(...args) },
}));

let mailer;

beforeAll(async () => {
  process.env.SMTP_HOST = 'smtp.example.com';
  process.env.SMTP_PORT = '587';
  process.env.SMTP_USER = 'sender@example.com';
  process.env.SMTP_PASS = 'secret';
  process.env.CONTACT_EMAIL_TO = 'support@example.com';
  mailer = await import('./mailer.js');
});

describe('isMailerConfigured', () => {
  it('is true once SMTP_HOST/SMTP_USER/SMTP_PASS/CONTACT_EMAIL_TO are all set', () => {
    expect(mailer.isMailerConfigured()).toBe(true);
  });
});

describe('sendContactEmail', () => {
  it('sends via the configured transport with the submitter set as replyTo', async () => {
    await mailer.sendContactEmail({ name: '田中太郎', email: 'tanaka@example.com', message: 'テストメッセージ' });

    expect(createTransport).toHaveBeenCalledWith(
      expect.objectContaining({
        host: 'smtp.example.com',
        port: 587,
        secure: false,
        auth: { user: 'sender@example.com', pass: 'secret' },
      })
    );
    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        from: 'sender@example.com',
        to: 'support@example.com',
        replyTo: 'tanaka@example.com',
        subject: expect.stringContaining('田中太郎'),
        text: expect.stringContaining('テストメッセージ'),
      })
    );
  });

  it('reuses the same transport across calls instead of recreating it', async () => {
    createTransport.mockClear();
    await mailer.sendContactEmail({ name: 'a', email: 'a@example.com', message: 'm' });
    expect(createTransport).not.toHaveBeenCalled();
  });
});
