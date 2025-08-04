import React from 'react';  
import { render } from '@testing-library/react';
import TaskList from './TaskList';
import { TaskProvider } from '../contexts/TaskContext';

describe('TaskList', () => {
  test('renders without crashing', () => {
    const { container } = render(
      <TaskProvider>
        <TaskList />
      </TaskProvider>
    );
    
    expect(container.firstChild).toBeInTheDocument();
  });
});