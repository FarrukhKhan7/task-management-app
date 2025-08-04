"use client";
import React from 'react'; 
import '../styles/globals.css';
import { TaskProvider } from "../contexts/TaskContext";
import { queryClient } from "../lib/api";
import { QueryClientProvider } from "@tanstack/react-query";
import Header from "../components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <QueryClientProvider client={queryClient}>
          <TaskProvider>
            <Header />
            <main className="container mx-auto p-4 max-w-6xl">
              {children}
            </main>
          </TaskProvider>
        </QueryClientProvider>
      </body>
    </html>
  );
}