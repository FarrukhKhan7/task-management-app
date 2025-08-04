import React from 'react';  
import { render, screen, fireEvent } from '@testing-library/react'
import AddTask from './AddTask'
import { TaskProvider } from '../contexts/TaskContext'

describe('AddTask', () => {
  it('opens TaskForm when button is clicked', () => {
    render(
      <TaskProvider>
        <AddTask />
      </TaskProvider>
    )
    
    fireEvent.click(screen.getByText('Create New Task'))
    expect(screen.getByText('Add Task')).toBeInTheDocument() // Form title
  })
})