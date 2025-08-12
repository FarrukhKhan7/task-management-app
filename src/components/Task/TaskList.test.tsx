import React from 'react';
import { render } from '@testing-library/react';
import TaskList from './TaskList';

jest.mock('../../contexts/TaskContext', () => ({
  useTasks: () => ({ tasks: [] })
}));

jest.mock('../../contexts/AuthContext', () => ({
  useAuth: () => ({ currentUser: null })
}));

jest.mock('./TaskCard', () => () => <div />);

test('renders without crashing', () => {
  render(<TaskList />);
});