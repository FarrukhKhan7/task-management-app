"use client";
import { createContext, useContext, useState, ReactNode } from 'react';
import { User, Task } from '../types';
import React from 'react';  

interface TaskContextType {
  tasks: Task[];
  users: User[];
  user: User | null;
  addTask: (task: Omit<Task, 'id'>) => void;
  updateTask: (task: Task) => void;
  deleteTask: (id: string) => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: string) => void;
}

const dummyUsers: User[] = [
  { id: '1', name: 'Ali', email: 'ali@example.com', role: 'user' },
  { id: '2', name: 'Ahmed', email: 'ahmed@example.com', role: 'user' },
  { id: '3', name: 'Admin', email: 'admin@example.com', role: 'admin' }
];

const dummyTasks: Task[] = [
  { 
    id: "1", 
    title: "API Integration", 
    description: "Connect frontend to task endpoints", 
    assignedTo: "2",
    status: "in-progress"
  },
  { 
    id: "2", 
    title: "UI Redesign", 
    description: "Update dashboard components", 
    assignedTo: "1",
    status: "pending"
  },
  { 
    id: "3", 
    title: "Database Migration", 
    description: "Move user data to new cluster", 
    assignedTo: "3",
    status: "completed"
  },
    { 
    id: "4", 
    title: "UI Improvements", 
    description: "Connect frontend to task endpoints", 
    assignedTo: "1",
    status: "in-progress"
  },
  { 
    id: "5", 
    title: "Bug Fixes", 
    description: "Update dashboard components", 
    assignedTo: "1",
    status: "pending"
  },
  { 
    id: "6", 
    title: "Performance Optimization", 
    description: "Move user data to new cluster", 
    assignedTo: "3",
    status: "completed"
  }
];

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(dummyTasks);
  const [users, setUsers] = useState<User[]>(dummyUsers);
  const [user, setUser] = useState<User | null>(dummyUsers[2]);

  const addTask = (newTask: Omit<Task, 'id'>) => {
    setTasks([...tasks, { ...newTask, id: Date.now().toString() }]);
  };

  const updateTask = (updatedTask: Task) => {
    setTasks(tasks.map(task => task.id === updatedTask.id ? updatedTask : task));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addUser = (newUser: Omit<User, 'id'>) => {
    setUsers([...users, { ...newUser, id: Date.now().toString() }]);
  };

  const updateUser = (updatedUser: User) => {
    setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <TaskContext.Provider value={{ 
      tasks, users, user,
      addTask, updateTask, deleteTask,
      addUser, updateUser, deleteUser
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
}