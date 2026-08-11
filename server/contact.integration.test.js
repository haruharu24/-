// @vitest-environment node
import { describe, it, expect, beforeAll, afterAll, vi } from 'vitest';
import fs from 'fs';
import os from 'os';
import path from 'path';
import webpush from 'web-push';

const sendMail = vi.fn().mockResolvedValue({ messageId: 'test' });
vi.mock('nodemailer', () => ({
  default: { createTransport: () => ({ sendMail }) },
}));

let baseUrl;
let serverModule;

beforeAll(async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'medimate-contact-'));
  process.env.MEDIMATE_DATA_DIR = tmpDir;
  process.env.JWT_SECRET = 'contact-test-secret';
  const vapid = webpush.generateVAPIDKeys();
  process.env.VAPID_PUBLIC_KEY = vapid.publicKey;
  process.env.VAPID_PRIVATE_KEY = vapid.privateKey;
  process.env.VAPID_SUBJECT = 'mailto:test@example.com';
  process.env.CORS_ORIGIN = 'http://localhost:5173';
  process.env.PUBLIC_SERVER_URL = 'http://localhost:0';
  process.env.REVENUECAT_WEBHOOK_SECRET = 'contact-test-revenuecat-secret';
  process.env.SMTP_HOST = 'smtp.example.com';
  process.env.SMTP_PORT = '587';
  process.env.SMTP_USER = 'sender@example.com';
  process.env.SMTP_PASS = 'secret';
  process.env.CONTACT_EMAIL_TO = 'support@example.com';

  serverModule = await import('./index.js');
  await new Promise(resolve => serverModule.server.listen(0, resolve));
  const port = serverModule.server.address().port;
  baseUrl = `http://localhost:${port}`;
});

afterAll(async () => {
  serverModule.cronTask.stop();
  await new Promise(resolve => serverModule.server.close(resolve));
});

const postJson = (path, body) =>
  fetch(`${baseUrl}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

describe('contact form endpoint (SMTP configured)', () => {
  it('sends the email and returns ok', async () => {
    const res = await postJson('/api/contact', {
      name: '田中太郎',
      email: 'tanaka@example.com',
      message: 'アプリの使い方について質問があります。',
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);

    expect(sendMail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: 'support@example.com',
        replyTo: 'tanaka@example.com',
        subject: expect.stringContaining('田中太郎'),
      })
    );
  });

  it('responds 500 when the transport rejects', async () => {
    sendMail.mockRejectedValueOnce(new Error('SMTP connection refused'));
    const res = await postJson('/api/contact', {
      name: 'エラーテスト',
      email: 'error@example.com',
      message: 'これは失敗するはずです。',
    });
    expect(res.status).toBe(500);
  });
});
