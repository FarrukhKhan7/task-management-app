import React, { useState } from 'react';  
import { useTasks } from "../../contexts/TaskContext";
import TaskCard from "./TaskCard";
import { useAuth } from "../../contexts/AuthContext";

export default function TaskList({ adminView = false }) {
  const { tasks } = useTasks();
  const { currentUser } = useAuth();

  // Define your tabs and their filters here
  const tabs = [
    {
      key: 'all',
      label: 'All Tasks',
      filter: (task: any) => true,
    },
    {
      key: 'my',
      label: 'My Tasks',
      filter: (task: any) => task.assignedTo === currentUser?.uid,
    },
    {
      key: 'completed',
      label: 'Completed',
      filter: (task: any) => task.status === 'completed',
    },
      {
      key: 'pending',
      label: 'Pending',
      filter: (task: any) => task.status === 'pending',
    },
      {
      key: 'in-progress',
      label: 'In Progress',
      filter: (task: any) => task.status === 'in-progress',
    },
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].key);

  const filteredTasks = tasks.filter(
    tabs.find(tab => tab.key === activeTab)?.filter || (() => true)
  );

  return (
    <div className="space-y-4">
      <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap no-scrollbar sm:justify-start">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`py-2 px-4 font-medium text-sm focus:outline-none flex-shrink-0 cursor-pointer ${
              activeTab === tab.key
                ? 'border-b-2 border-blue-500 text-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              adminView={adminView} 
            />
          ))
        ) : (
          <div className="col-span-full text-center py-8 text-gray-500">
            No tasks to display
          </div>
        )}
      </div>
    </div>
  );
}