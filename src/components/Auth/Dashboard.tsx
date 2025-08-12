import React from "react"
import Header from "./Header"
import TaskList from "../Task/TaskList";
import AddTask from "../Task/AddTask";
import useUserRole from "../../hooks/useUserRole";
import { FullPageSpinner } from '../common/Spinner';

export default function Dashboard() {
  const { name } = useUserRole();
  return (
    <>
      <Header />
      <div className="container mx-auto p-4 max-w-6xl">
        <div className="mb-4">
         <i>Welcome <strong className="font-semibold">{name ? name : <FullPageSpinner /> }!</strong></i>
        </div>
        <AddTask />
        <TaskList />
      </div>
    </>
  )
}
