import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, test, vi } from 'vitest';
import AuthPage from '../pages/AuthPage';

vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ signIn: vi.fn() }) }));

test('register form asks for name, email and password', () => {
  render(<MemoryRouter><AuthPage mode="register" /></MemoryRouter>);
  expect(screen.getByLabelText('Name')).toBeTruthy();
  expect(screen.getByLabelText('Email')).toBeTruthy();
  expect(screen.getByLabelText('Password').minLength).toBe(8);
});
