"use client";
import React from 'react';
import { useState } from 'react';
import { useTasks } from '../../contexts/TaskContext';
import TaskList from '../../components/TaskList';
import { User } from '../../types';

export default function AdminPage() {
  const { users, addUser, updateUser, deleteUser } = useTasks();
  const [activeTab, setActiveTab] = useState<'users' | 'tasks'>('users');
  const [editUser, setEditUser] = useState<User | null>(null);
  const [newUser, setNewUser] = useState<Omit<User, 'id'>>({ 
    name: '', 
    email: '', 
    role: 'user' 
  });

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editUser) {
      updateUser(editUser);
      setEditUser(null);
    } else {
      addUser(newUser);
    }
    setNewUser({ name: '', email: '', role: 'user' });
  };

  return (
   <div className="container mx-auto p-4 max-w-6xl">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>

      {/* Tabs */}
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 font-medium ${
            activeTab === 'users' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'
          }`}
        >
          User Management
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`px-4 py-2 font-medium ${
            activeTab === 'tasks' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'
          }`}
        >
          Task Management
        </button>
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div>
          {/* Add/Edit User Form */}
          <form onSubmit={handleUserSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg w-full lg:w-1/2">
            <h3 className="font-medium mb-3">
              {editUser ? 'Edit User' : 'Add New User'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
              <input
                type="text"
                placeholder="Name"
                value={editUser ? editUser.name : newUser.name}
                onChange={(e) =>
                  editUser
                    ? setEditUser({ ...editUser, name: e.target.value })
                    : setNewUser({ ...newUser, name: e.target.value })
                }
                className="p-2 border rounded"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={editUser ? editUser.email : newUser.email}
                onChange={(e) =>
                  editUser
                    ? setEditUser({ ...editUser, email: e.target.value })
                    : setNewUser({ ...newUser, email: e.target.value })
                }
                className="p-2 border rounded"
                required
              />
            </div>
        
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={editUser ? editUser.role : newUser.role}
                onChange={(e) =>
                  editUser
                    ? setEditUser({ ...editUser, role: e.target.value as 'user' | 'admin' })
                    : setNewUser({ ...newUser, role: e.target.value as 'user' | 'admin' })
                }
                className="p-2 border rounded w-full sm:flex-1"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full sm:w-auto"
                >
                  {editUser ? 'Update' : 'Add'}
                </button>
                {editUser && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditUser(null);
                      setNewUser({ name: '', email: '', role: 'user' });
                    }}
                    className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 w-full sm:w-auto"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>

          {/* Users Table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-3 border text-left">Name</th>
                  <th className="p-3 border text-left">Email</th>
                  <th className="p-3 border text-left">Role</th>
                  <th className="p-3 border text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border hover:bg-gray-50">
                    <td className="p-3 border">{user.name}</td>
                    <td className="p-3 border">{user.email}</td>
                    <td className="p-3 border capitalize">{user.role}</td>
                    <td className="p-3 border">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditUser(user)}
                          className="text-blue-600 hover:text-blue-800 text-sm px-3 py-1 bg-blue-50 rounded"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${user.name}?`)) deleteUser(user.id);
                          }}
                          className="text-red-600 hover:text-red-800 text-sm px-3 py-1 bg-red-50 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tasks Tab */}
      {activeTab === 'tasks' && (
        <div>
          <TaskList adminView={true} />
        </div>
      )}
    </div>
  );
}