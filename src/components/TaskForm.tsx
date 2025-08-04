"use client";
import React from 'react';
import { useState, useEffect } from "react";
import { useTasks } from "../contexts/TaskContext";
import { Task, TaskFormProps } from "../types";

export default function TaskForm({ initialData, onSubmit, onClose }: TaskFormProps) {
  const { users } = useTasks();
  const [form, setForm] = useState<Omit<Task, 'id'>>({
    title: "",
    description: "",
    assignedTo: "",
    status: "pending"
  });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      id: initialData?.id || Date.now().toString()
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 p-4 bg-opacity-40 flex items-center justify-center z-50">
     <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {initialData ? "Edit Task" : "Add Task"}
        </h2>
        
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">Title*</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({...form, title: e.target.value})}
              className="w-full p-2 border rounded"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({...form, description: e.target.value})}
              className="w-full p-2 border rounded min-h-[100px]"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Assignee*</label>
            <select
              value={form.assignedTo}
              onChange={(e) => setForm({...form, assignedTo: e.target.value})}
              className="w-full p-2 border rounded"
              required
            >
              <option value="">Select Assignee</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Status*</label>
            <select
              value={form.status}
              onChange={(e) => setForm({...form, status: e.target.value as "pending" | "in-progress" | "completed"})}
              className="w-full p-2 border rounded"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            className="flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 active:scale-95 transition-all"
          >
            {initialData ? "Update" : "Create"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 active:scale-95 transition-all"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}