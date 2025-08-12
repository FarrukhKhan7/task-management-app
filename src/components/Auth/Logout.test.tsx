import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom'; // Required for toBeInTheDocument
import Logout from './Logout';

// Mock the auth context
jest.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({ logout: jest.fn() }),
}));

test('renders sign out button', () => {
  render(
    <MemoryRouter>
      <Logout />
    </MemoryRouter>
  );
  
  expect(screen.getByText('Sign Out')).toBeTruthy(); // Basic assertion
});