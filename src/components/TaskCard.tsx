"use client";
import React from 'react';  
import { useState } from "react";
import { useTasks } from "../contexts/TaskContext";
import TaskForm from "./TaskForm";
import { Task } from "../types";

interface TaskCardProps {
  task: Task;
  adminView?: boolean;
}

export default function TaskCard({ task }: TaskCardProps) {
  const { users, updateTask, deleteTask } = useTasks();
  const [edit, setEdit] = useState(false);
  const assignee = users.find(u => u.id === task.assignedTo);

  const statusColors = {
    pending: "bg-gray-100 text-gray-800",
    "in-progress": "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800"
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
      deleteTask(task.id);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-xs hover:shadow-sm transition-shadow">
      <div className="space-y-2">
        <h3 className="font-medium text-gray-800">{task.title}</h3>
        
        {task.description && (
          <p className="text-gray-600 text-sm bg-gray-50 p-2 rounded">
            {task.description}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-2 gap-2 sm:gap-0">
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 text-xs rounded-full ${statusColors[task.status]}`}>
              {task.status.replace("-", " ")}
            </span>
            <span className="text-xs text-gray-500">
              {assignee ? assignee.name : "Unassigned"}
            </span>
          </div>
          <div className="flex justify-end gap-2 w-full sm:w-auto">
            <button
              onClick={() => setEdit(true)}
              className="text-sm sm:text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 active:scale-95 transition-all w-auto"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="text-sm sm:text-xs px-3 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100 active:scale-95 transition-all w-auto"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      {edit && (
        <TaskForm
          initialData={task}
          onSubmit={(updatedTask) => {
            updateTask(updatedTask);
            setEdit(false);
          }}
          onClose={() => setEdit(false)}
        />
      )}
    </div>
  );
}