// Task type definition
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

// API request/response types
export interface CreateTaskRequest {
  title: string;
}

export interface UpdateTaskRequest {
  completed: boolean;
}

export interface ApiError {
  message: string;
}
