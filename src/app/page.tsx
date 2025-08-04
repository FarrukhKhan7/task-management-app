"use client";
import React from 'react';  
import TaskList from "../components/TaskList";
import AddTask from "../components/AddTask";

export default function Home() {
  return (
    <>
      <AddTask />
      <TaskList />
    </>
  );
}