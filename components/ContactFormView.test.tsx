import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactFormView } from './ContactFormView';
import * as contactApi from '../utils/contact';

describe('ContactFormView', () => {
  it('disables the submit button until all fields are filled', async () => {
    const user = userEvent.setup();
    render(<ContactFormView onClose={vi.fn()} />);

    const submit = screen.getByRole('button', { name: '送信する' });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText('お名前'), '田中太郎');
    await user.type(screen.getByLabelText('メールアドレス'), 'tanaka@example.com');
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText('お問い合わせ内容'), 'アプリの使い方について質問があります。');
    expect(submit).toBeEnabled();
  });

  it('submits the form and shows the success state', async () => {
    const user = userEvent.setup();
    const spy = vi.spyOn(contactApi, 'submitContactForm').mockResolvedValue({ ok: true });
    render(<ContactFormView onClose={vi.fn()} />);

    await user.type(screen.getByLabelText('お名前'), '田中太郎');
    await user.type(screen.getByLabelText('メールアドレス'), 'tanaka@example.com');
    await user.type(screen.getByLabelText('お問い合わせ内容'), 'テストメッセージ');
    await user.click(screen.getByRole('button', { name: '送信する' }));

    expect(await screen.findByText('送信しました')).toBeInTheDocument();
    expect(spy).toHaveBeenCalledWith({ name: '田中太郎', email: 'tanaka@example.com', message: 'テストメッセージ' });
  });

  it('shows the server error message when submission fails', async () => {
    const user = userEvent.setup();
    vi.spyOn(contactApi, 'submitContactForm').mockRejectedValue(new Error('現在お問い合わせを受け付けできません。'));
    render(<ContactFormView onClose={vi.fn()} />);

    await user.type(screen.getByLabelText('お名前'), '田中太郎');
    await user.type(screen.getByLabelText('メールアドレス'), 'tanaka@example.com');
    await user.type(screen.getByLabelText('お問い合わせ内容'), 'テスト');
    await user.click(screen.getByRole('button', { name: '送信する' }));

    expect(await screen.findByText('現在お問い合わせを受け付けできません。')).toBeInTheDocument();
    expect(screen.queryByText('送信しました')).not.toBeInTheDocument();
  });

  it('calls onClose when the back button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ContactFormView onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: '戻る' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
