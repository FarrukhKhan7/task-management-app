"use client";
import React from 'react';  
import Link from 'next/link';
import { useTasks } from '../contexts/TaskContext';
import { usePathname } from 'next/navigation';

export default function Header() {
  const { user } = useTasks();
  const pathname = usePathname();
  const isAdminPage = pathname === '/admin';

  return (
    <div className='bg-white shadow-md p-3 sm:p-4 mb-4 sm:mb-6 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0'>
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00003f] sm:mr-0 mr-2">
        Task Management System
      </h1>
      
      {user?.role === 'admin' && (
        <div className="flex gap-2 sm:gap-3">
          {isAdminPage && (
            <Link
              href="/"
              className="px-3 py-1 sm:px-4 sm:py-2 text-sm sm:text-base bg-gray-100 hover:bg-gray-200 text-gray-800 rounded transition-colors flex items-center"
            >
              Back
            </Link>
          )}
          <Link
            href="/admin"
            className={`px-3 py-1 sm:px-4 sm:py-2 text-sm sm:text-base rounded transition-colors ${
              isAdminPage 
                ? 'bg-gray-200 text-gray-800' 
                : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            }`}
          >
            {isAdminPage ? 'Admin' : 'Admin'}
          </Link>
        </div>
      )}
    </div>
  );
}