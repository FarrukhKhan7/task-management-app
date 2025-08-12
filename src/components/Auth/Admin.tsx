import React from 'react';
import { useState } from 'react';
import { useTasks } from '../../contexts/TaskContext';
import TaskList from '../Task/TaskList';
import type { User } from '../../types';
import Header from './Header';

export default function Admin() {
  const { users, updateUser, deleteUser } = useTasks();
  const [activeTab, setActiveTab] = useState<'users' | 'tasks'>('users');
  const [editUser, setEditUser] = useState<User | null>(null);

  const handleUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editUser) {
      updateUser(editUser);
      setEditUser(null);
    }
  };

  return (
    <>
      <Header />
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

      {/* Edit User Modal */}
      {editUser && (
        <div className="fixed inset-0 bg-black/70 p-4 bg-opacity-40 flex items-center justify-center z-50">
          <form onSubmit={handleUserSubmit} className="bg-white p-6 rounded shadow w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Edit User</h2>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Name*</label>
                <input
                  type="text"
                  value={editUser.name}
                  onChange={(e) => setEditUser({...editUser, name: e.target.value})}
                  className="w-full p-2 border rounded"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={editUser.email}
                  onChange={(e) => setEditUser({...editUser, email: e.target.value})}
                  className="w-full p-2 border text-gray-600 rounded bg-gray-200 cursor-not-allowed"
                  disabled
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Role*</label>
                <select
                  value={editUser.role}
                  onChange={(e) => setEditUser({...editUser, role: e.target.value as 'user' | 'admin'})}
                  className="w-full p-2 border rounded"
                  required
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                type="submit"
                className="flex-1 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 active:scale-95 transition-all"
              >
                Update
              </button>
              <button
                type="button"
                onClick={() => setEditUser(null)}
                className="flex-1 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 active:scale-95 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}