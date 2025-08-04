export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  assignedTo: string;
  status: 'pending' | 'in-progress' | 'completed';
}

export interface TaskFormProps {
  initialData: Task | null;
  onSubmit: (task: Task) => void;
  onClose: () => void;
}