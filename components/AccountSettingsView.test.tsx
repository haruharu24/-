import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AccountSettingsView } from './AccountSettingsView';

describe('AccountSettingsView', () => {
  it('shows the signed-in email', () => {
    render(<AccountSettingsView email="alice@example.com" onDeleteAccount={vi.fn()} onClose={vi.fn()} />);
    expect(screen.getByText('alice@example.com')).toBeInTheDocument();
  });

  it('calls onClose when the back button is clicked', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<AccountSettingsView email="alice@example.com" onDeleteAccount={vi.fn()} onClose={onClose} />);

    await user.click(screen.getByRole('button', { name: '戻る' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('opens the delete-account modal and requires both password and the confirm word before submitting', async () => {
    const user = userEvent.setup();
    render(<AccountSettingsView email="alice@example.com" onDeleteAccount={vi.fn()} onClose={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /アカウントを削除/ }));
    const submit = screen.getByRole('button', { name: '完全に削除する' });
    expect(submit).toBeDisabled();

    await user.type(screen.getByLabelText('パスワード'), 'password123');
    expect(submit).toBeDisabled(); // confirm word not yet typed

    await user.type(screen.getByLabelText('確認のため「削除」と入力してください'), '削除');
    expect(submit).toBeEnabled();
  });

  it('calls onDeleteAccount with the entered password', async () => {
    const user = userEvent.setup();
    const onDeleteAccount = vi.fn().mockResolvedValue(undefined);
    render(<AccountSettingsView email="alice@example.com" onDeleteAccount={onDeleteAccount} onClose={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /アカウントを削除/ }));
    await user.type(screen.getByLabelText('パスワード'), 'password123');
    await user.type(screen.getByLabelText('確認のため「削除」と入力してください'), '削除');
    await user.click(screen.getByRole('button', { name: '完全に削除する' }));

    expect(onDeleteAccount).toHaveBeenCalledWith('password123');
  });

  it('shows the server error, including blocking household names, when deletion is refused', async () => {
    const user = userEvent.setup();
    const apiError = Object.assign(new Error('先に権限を移譲してください'), {
      data: { households: [{ id: 'h1', name: 'テスト家族' }] },
    });
    const onDeleteAccount = vi.fn().mockRejectedValue(apiError);
    render(<AccountSettingsView email="alice@example.com" onDeleteAccount={onDeleteAccount} onClose={vi.fn()} />);

    await user.click(screen.getByRole('button', { name: /アカウントを削除/ }));
    await user.type(screen.getByLabelText('パスワード'), 'password123');
    await user.type(screen.getByLabelText('確認のため「削除」と入力してください'), '削除');
    await user.click(screen.getByRole('button', { name: '完全に削除する' }));

    expect(await screen.findByText(/先に権限を移譲してください/)).toBeInTheDocument();
    expect(screen.getByText(/テスト家族/)).toBeInTheDocument();
  });
});
