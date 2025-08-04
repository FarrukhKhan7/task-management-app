import React from 'react';  
import { render, screen, fireEvent } from '@testing-library/react';
import TaskCard from './TaskCard';
import { TaskProvider } from '../contexts/TaskContext';

const sampleTask = {
  id: '1',
  title: 'Test Task',
  description: 'Test Description',
  assignedTo: '1',
  status: 'pending' as 'pending'
};

describe('TaskCard', () => {
  test('displays task info', () => {
    render(
      <TaskProvider>
        <TaskCard task={sampleTask} />
      </TaskProvider>
    );
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('pending')).toBeInTheDocument();
  });

  test('opens edit form', () => {
    render(
      <TaskProvider>
        <TaskCard task={sampleTask} />
      </TaskProvider>
    );
    fireEvent.click(screen.getByText('Edit'));
    expect(screen.getByText('Edit Task')).toBeInTheDocument();
  });

  test('shows delete confirmation', () => {
    window.confirm = jest.fn(() => true);
    render(
      <TaskProvider>
        <TaskCard task={sampleTask} />
      </TaskProvider>
    );
    fireEvent.click(screen.getByText('Delete'));
    expect(window.confirm).toHaveBeenCalledWith(
      'Are you sure you want to delete "Test Task"?'
    );
  });
});