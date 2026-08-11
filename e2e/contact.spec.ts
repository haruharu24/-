import { test, expect } from '@playwright/test';

test.describe('contact form', () => {
  test('disables submit until all fields are filled, then shows the success state', async ({ page }) => {
    await page.route('**/api/contact', async route => {
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) });
    });

    await page.goto('/');
    await page.getByRole('button', { name: '設定', exact: true }).click();
    await page.getByText('お問い合わせ').click();

    const submit = page.getByRole('button', { name: '送信する' });
    await expect(submit).toBeDisabled();

    await page.getByLabel('お名前').fill('田中太郎');
    await page.getByLabel('メールアドレス').fill('tanaka@example.com');
    await page.getByLabel('お問い合わせ内容').fill('アプリの使い方について質問があります。');
    await expect(submit).toBeEnabled();

    await submit.click();
    await expect(page.getByText('送信しました')).toBeVisible();
  });

  test('shows the server error message when the request fails', async ({ page }) => {
    await page.route('**/api/contact', async route => {
      await route.fulfill({ status: 503, contentType: 'application/json', body: JSON.stringify({ error: '現在お問い合わせを受け付けできません。しばらくしてから再度お試しください。' }) });
    });

    await page.goto('/');
    await page.getByRole('button', { name: '設定', exact: true }).click();
    await page.getByText('お問い合わせ').click();

    await page.getByLabel('お名前').fill('田中太郎');
    await page.getByLabel('メールアドレス').fill('tanaka@example.com');
    await page.getByLabel('お問い合わせ内容').fill('テスト');
    await page.getByRole('button', { name: '送信する' }).click();

    await expect(page.getByText('現在お問い合わせを受け付けできません。しばらくしてから再度お試しください。')).toBeVisible();
  });
});
