export type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
  createdAt: number;
};

export type Filter = 'all' | 'active' | 'completed';
