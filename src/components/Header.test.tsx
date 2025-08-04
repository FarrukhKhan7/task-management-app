import React from 'react';  
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import Header from './Header'
import { TaskProvider } from '../contexts/TaskContext'
import { usePathname } from 'next/navigation'

jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}))

describe('Header', () => {
  it('renders the title', () => {
    (usePathname as jest.Mock).mockReturnValue('/')
    render(
      <TaskProvider>
        <Header />
      </TaskProvider>
    )
    expect(screen.getByText('Task Management System')).toBeInTheDocument()
  })

  it('shows admin button when user is admin', () => {
    (usePathname as jest.Mock).mockReturnValue('/')
    render(
      <TaskProvider>
        <Header />
      </TaskProvider>
    )
    expect(screen.getByText('Admin')).toBeInTheDocument()
  })
})