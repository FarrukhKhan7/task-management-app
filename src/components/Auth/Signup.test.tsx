import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import Signup from './Signup';

// Mock required hooks
jest.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({ signup: jest.fn() }),
}));

test('renders signup form', () => {
  render(
    <MemoryRouter>
      <Signup />
    </MemoryRouter>
  );
  
  expect(screen.getByPlaceholderText(/enter name/i)).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/enter email/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
});