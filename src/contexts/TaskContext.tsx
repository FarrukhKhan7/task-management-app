import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from "react";
import { collection, doc, onSnapshot, setDoc, serverTimestamp, updateDoc, deleteDoc, query} from 'firebase/firestore';
import { auth, db } from '../firebase';
import type {  Task, User, TaskContextType } from "../types";

export const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  // Realtime tasks subscription
  useEffect(() => {
    const q = query(collection(db, 'tasks'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          title: data.title,
          description: data.description,
          assignedTo: data.assignedTo,
          status: data.status,
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt,
          updatedAt: data.updatedAt?.toDate ? data.updatedAt.toDate() : data.updatedAt
        } as Task;
      });
      setTasks(tasksData);
    });

    return () => unsubscribe();
  }, []); 

  // Fetch all users in realtime
  useEffect(() => {
    const usersQuery = collection(db, 'users');
    const unsubscribe = onSnapshot(usersQuery, (snapshot) => {
      const usersData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as User[];
      setUsers(usersData);
    });

    return () => unsubscribe();
  }, []);

  // Realtime Add Task
  const addTask = (newTask: Omit<Task, 'id'>) => {
    const newId = Date.now().toString();
    setTasks(prev => [...prev, { ...newTask, id: newId }]);
    setDoc(doc(db, 'tasks', newId), {
      ...newTask,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }).catch(error => {
      console.error("Failed to add task:", error);
      // Revert local state if Firebase fails
      setTasks(prev => prev.filter(t => t.id !== newId));
    });
  };

  // Realtime Update Task
  const updateTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    updateDoc(doc(db, 'tasks', updatedTask.id), {
      ...updatedTask,
      updatedAt: serverTimestamp()
    }).catch(console.error);
  };

  // Realtime Delete Task
  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    deleteDoc(doc(db, 'tasks', id)).catch(console.error);
  };

  // Add User Realtime
  const addUser = (newUser: Omit<User, 'id'>) => {
    const newId = Date.now().toString();
    setUsers(prev => [...prev, { ...newUser, id: newId }]);
    setDoc(doc(db, 'users', newId), {
      ...newUser,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    }).catch(error => {
      console.error("Failed to add user:", error);
      // Revert local state on error
      setUsers(prev => prev.filter(u => u.id !== newId));
    });
  };

  // Update User Realtime
  const updateUser = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    
    updateDoc(doc(db, 'users', updatedUser.id), {
      ...updatedUser,
      updatedAt: serverTimestamp()
    }).catch(console.error);
  };

  // Delete User Realtime
  const deleteUser = async (userId: string) => {
    try {
      setUsers(prev => prev.filter(u => u.id !== userId));
      // Delete from main users collection
      await deleteDoc(doc(db, "users", userId));
      const userToDelete = users.find(u => u.id === userId);
      // disabledUsers collection (for auth blocking)
      await setDoc(doc(db, "disabledUsers", userId), {
        timestamp: new Date(),
        revokedBy: auth.currentUser?.uid,
        name: userToDelete?.name
      });
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <TaskContext.Provider value={{ 
      tasks, users,
      addTask, updateTask, deleteTask,
      addUser, updateUser, deleteUser
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
}
