import React from 'react';  
import { render } from '@testing-library/react';
import TaskForm from './TaskForm';
import { TaskProvider } from '../../contexts/TaskContext';

describe('TaskForm', () => {
  test('renders without crashing', () => {
    render(
      <TaskProvider>
        <TaskForm 
          onSubmit={() => {}} 
          onClose={() => {}}
          initialData={null} 
        />
      </TaskProvider>
    );
    
    expect(document.querySelector('form')).toBeTruthy();
  });
});