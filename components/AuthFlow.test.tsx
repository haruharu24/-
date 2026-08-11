import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AuthFlow } from './AuthFlow';

describe('AuthFlow (choice screen)', () => {
  it('shows the register and login entry points before any credentials form', () => {
    render(<AuthFlow onLogin={vi.fn()} onRegister={vi.fn()} />);

    expect(screen.getByRole('button', { name: '新規登録する' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '既にアカウントをお持ちの方はこちら' })).toBeInTheDocument();
    expect(screen.queryByPlaceholderText('メールアドレス')).not.toBeInTheDocument();
  });

  it('returns to the choice screen via the back button', async () => {
    const user = userEvent.setup();
    render(<AuthFlow onLogin={vi.fn()} onRegister={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: '既にアカウントをお持ちの方はこちら' }));
    expect(screen.getByPlaceholderText('メールアドレス')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /戻る/ }));
    expect(screen.getByRole('button', { name: '新規登録する' })).toBeInTheDocument();
  });
});

describe('AuthFlow (login)', () => {
  it('disables the login button until both fields are filled', async () => {
    const user = userEvent.setup();
    render(<AuthFlow onLogin={vi.fn()} onRegister={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: '既にアカウントをお持ちの方はこちら' }));
    const submit = screen.getByRole('button', { name: 'ログインする' });
    expect(submit).toBeDisabled();

    await user.type(screen.getByPlaceholderText('メールアドレス'), 'a@example.com');
    await user.type(screen.getByPlaceholderText('パスワード(8文字以上)'), 'password123');
    expect(submit).toBeEnabled();
  });

  it('calls onLogin with the entered credentials', async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn().mockResolvedValue(undefined);
    render(<AuthFlow onLogin={onLogin} onRegister={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: '既にアカウントをお持ちの方はこちら' }));
    await user.type(screen.getByPlaceholderText('メールアドレス'), 'a@example.com');
    await user.type(screen.getByPlaceholderText('パスワード(8文字以上)'), 'password123');
    await user.click(screen.getByRole('button', { name: 'ログインする' }));

    expect(onLogin).toHaveBeenCalledWith('a@example.com', 'password123');
  });

  it('shows an error message when login fails', async () => {
    const user = userEvent.setup();
    const onLogin = vi.fn().mockRejectedValue(new Error('メールアドレスまたはパスワードが違います'));
    render(<AuthFlow onLogin={onLogin} onRegister={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: '既にアカウントをお持ちの方はこちら' }));
    await user.type(screen.getByPlaceholderText('メールアドレス'), 'a@example.com');
    await user.type(screen.getByPlaceholderText('パスワード(8文字以上)'), 'wrongpass');
    await user.click(screen.getByRole('button', { name: 'ログインする' }));

    expect(await screen.findByText('メールアドレスまたはパスワードが違います')).toBeInTheDocument();
  });
});

describe('AuthFlow (register)', () => {
  it('calls onRegister with the entered credentials', async () => {
    const user = userEvent.setup();
    const onRegister = vi.fn().mockResolvedValue(undefined);
    render(<AuthFlow onLogin={vi.fn()} onRegister={onRegister} />);

    await user.click(screen.getByRole('button', { name: '新規登録する' }));
    await user.type(screen.getByPlaceholderText('メールアドレス'), 'new@example.com');
    await user.type(screen.getByPlaceholderText('パスワード(8文字以上)'), 'password123');
    await user.click(screen.getByRole('button', { name: 'アカウントを作成する' }));

    expect(onRegister).toHaveBeenCalledWith('new@example.com', 'password123');
  });
});
