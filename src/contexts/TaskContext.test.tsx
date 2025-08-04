import React from 'react';  
import { renderHook, act } from '@testing-library/react'
import { useTasks, TaskProvider } from './TaskContext'

describe('TaskContext', () => {
  it('adds a new task', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => <TaskProvider>{children}</TaskProvider>
    const { result } = renderHook(() => useTasks(), { wrapper })

    act(() => {
      result.current.addTask({
        title: 'New Task',
        description: 'Test Description',
        assignedTo: '1',
        status: 'pending'
      })
    })

    expect(result.current.tasks).toHaveLength(7) // 6 initial + 1 new
  })
})