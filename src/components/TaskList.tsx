"use client";
import React from 'react';  
import { useTasks } from "../contexts/TaskContext";
import TaskCard from "./TaskCard";

export default function TaskList({ adminView = false }) {
  const { tasks } = useTasks();
  
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            adminView={adminView} 
          />
        ))}
      </div>
    </div>
  );
}