"use client";
import React from 'react';  
import { useState } from "react";
import { useTasks } from "../contexts/TaskContext";
import TaskForm from "./TaskForm";

export default function AddTask() {
  const { addTask } = useTasks();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="mb-6 sm:mb-8">
      <button
        onClick={() => setShowForm(true)}
        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-sm sm:text-base rounded active:scale-95 transition-all sm:w-auto text-center"
      >
        Create New Task
      </button>
      {showForm && (
        <TaskForm
          initialData={null}
          onSubmit={addTask}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}