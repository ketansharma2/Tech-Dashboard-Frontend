import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import {
  Task,
  TasksState,
  TaskFilters,
  TaskCategory,
  CreateTaskPayload,
  UpdateTaskPayload,
} from '@/types/task.types';

// Mock data for development
const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Review Q4 Marketing Strategy',
    description: 'Go through the marketing strategy document and provide feedback',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    isCompleted: false,
    isImportant: true,
    isMyDay: true,
    dueDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    creatorId: '1',
    assigneeId: '1',
    assignee: {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
    },
    tags: ['marketing', 'strategy'],
  },
  {
    id: '2',
    title: 'Team standup meeting',
    description: 'Daily standup with the development team',
    priority: 'MEDIUM',
    status: 'TODO',
    isCompleted: false,
    isImportant: false,
    isMyDay: true,
    dueDate: new Date().toISOString(),
    dueTime: '10:00',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    creatorId: '1',
    isMeeting: true,
    meetingUrl: 'https://meet.google.com/abc-defg-hij',
    meetingStartTime: '10:00',
    meetingEndTime: '10:30',
  },
  {
    id: '3',
    title: 'Complete project documentation',
    description: 'Write comprehensive documentation for the new feature',
    priority: 'MEDIUM',
    status: 'TODO',
    isCompleted: false,
    isImportant: false,
    isMyDay: false,
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    creatorId: '1',
    assigneeId: '2',
    assignee: {
      id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane@example.com',
    },
    tags: ['documentation'],
  },
  {
    id: '4',
    title: 'Fix critical bug in payment module',
    description: 'Users are experiencing issues with payment processing',
    priority: 'URGENT',
    status: 'IN_PROGRESS',
    isCompleted: false,
    isImportant: true,
    isMyDay: true,
    dueDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    creatorId: '1',
    tags: ['bug', 'urgent', 'payment'],
  },
  {
    id: '5',
    title: 'Design review session',
    description: 'Review new UI designs with the design team',
    priority: 'MEDIUM',
    status: 'TODO',
    isCompleted: false,
    isImportant: false,
    isMyDay: false,
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    dueTime: '14:00',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    creatorId: '1',
    isMeeting: true,
    meetingUrl: 'https://zoom.us/j/123456789',
    meetingStartTime: '14:00',
    meetingEndTime: '15:00',
  },
  {
    id: '6',
    title: 'Update dependencies',
    description: 'Update all npm packages to latest versions',
    priority: 'LOW',
    status: 'COMPLETED',
    isCompleted: true,
    isImportant: false,
    isMyDay: false,
    dueDate: new Date(Date.now() - 86400000).toISOString(),
    completedAt: new Date().toISOString(),
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
    creatorId: '1',
    tags: ['maintenance'],
  },
];

const initialState: TasksState = {
  tasks: [],
  selectedTask: null,
  isLoading: false,
  isCreating: false,
  isUpdating: false,
  isDeleting: false,
  error: null,
  filters: {},
  activeCategory: 'MY_DAY',
};

// Async thunks
export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (filters: TaskFilters | undefined, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 500));
      return mockTasks;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch tasks');
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (payload: CreateTaskPayload, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 300));
      const newTask: Task = {
        id: Date.now().toString(),
        title: payload.title,
        description: payload.description,
        priority: payload.priority || 'MEDIUM',
        status: 'TODO',
        isCompleted: false,
        isImportant: payload.isImportant || false,
        isMyDay: payload.isMyDay || false,
        dueDate: payload.dueDate,
        dueTime: payload.dueTime,
        assigneeId: payload.assigneeId,
        isMeeting: payload.isMeeting,
        meetingUrl: payload.meetingUrl,
        meetingStartTime: payload.meetingStartTime,
        meetingEndTime: payload.meetingEndTime,
        tags: payload.tags,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        creatorId: '1', // TODO: Get from auth state
      };
      return newTask;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to create task');
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (payload: UpdateTaskPayload, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 300));
      return payload;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update task');
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (taskId: string, { rejectWithValue }) => {
    try {
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 300));
      return taskId;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to delete task');
    }
  }
);

export const toggleTaskComplete = createAsyncThunk(
  'tasks/toggleComplete',
  async ({ taskId, isCompleted }: { taskId: string; isCompleted: boolean }, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      return { taskId, isCompleted, completedAt: isCompleted ? new Date().toISOString() : null };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to toggle task');
    }
  }
);

export const toggleTaskImportant = createAsyncThunk(
  'tasks/toggleImportant',
  async ({ taskId, isImportant }: { taskId: string; isImportant: boolean }, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      return { taskId, isImportant };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to toggle important');
    }
  }
);

export const toggleTaskMyDay = createAsyncThunk(
  'tasks/toggleMyDay',
  async ({ taskId, isMyDay }: { taskId: string; isMyDay: boolean }, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 200));
      return { taskId, isMyDay };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to toggle my day');
    }
  }
);

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setActiveCategory: (state, action: PayloadAction<TaskCategory>) => {
      state.activeCategory = action.payload;
    },
    setSelectedTask: (state, action: PayloadAction<Task | null>) => {
      state.selectedTask = action.payload;
    },
    setFilters: (state, action: PayloadAction<TaskFilters>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch tasks
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Create task
      .addCase(createTask.pending, (state) => {
        state.isCreating = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.isCreating = false;
        state.tasks.unshift(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isCreating = false;
        state.error = action.payload as string;
      })
      // Update task
      .addCase(updateTask.pending, (state) => {
        state.isUpdating = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        state.isUpdating = false;
        const index = state.tasks.findIndex(t => t.id === action.payload.id);
        if (index !== -1) {
          const { dueDate, dueTime, assigneeId, reminderAt, ...rest } = action.payload;
          const updates = {
            ...rest,
            ...(dueDate !== undefined && { dueDate: dueDate || undefined }),
            ...(dueTime !== undefined && { dueTime: dueTime || undefined }),
            ...(assigneeId !== undefined && { assigneeId: assigneeId || undefined }),
            ...(reminderAt !== undefined && { reminderAt: reminderAt || undefined }),
            updatedAt: new Date().toISOString(),
          };
          state.tasks[index] = { ...state.tasks[index], ...updates };
        }
        if (state.selectedTask?.id === action.payload.id) {
          const { dueDate, dueTime, assigneeId, reminderAt, ...rest } = action.payload;
          const updates = {
            ...rest,
            ...(dueDate !== undefined && { dueDate: dueDate || undefined }),
            ...(dueTime !== undefined && { dueTime: dueTime || undefined }),
            ...(assigneeId !== undefined && { assigneeId: assigneeId || undefined }),
            ...(reminderAt !== undefined && { reminderAt: reminderAt || undefined }),
            updatedAt: new Date().toISOString(),
          };
          state.selectedTask = { ...state.selectedTask, ...updates };
        }
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.isUpdating = false;
        state.error = action.payload as string;
      })
      // Delete task
      .addCase(deleteTask.pending, (state) => {
        state.isDeleting = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.isDeleting = false;
        state.tasks = state.tasks.filter(t => t.id !== action.payload);
        if (state.selectedTask?.id === action.payload) {
          state.selectedTask = null;
        }
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.isDeleting = false;
        state.error = action.payload as string;
      })
      // Toggle complete
      .addCase(toggleTaskComplete.fulfilled, (state, action) => {
        const task = state.tasks.find(t => t.id === action.payload.taskId);
        if (task) {
          task.isCompleted = action.payload.isCompleted;
          task.status = action.payload.isCompleted ? 'COMPLETED' : 'TODO';
          task.completedAt = action.payload.completedAt || undefined;
        }
        if (state.selectedTask?.id === action.payload.taskId) {
          state.selectedTask.isCompleted = action.payload.isCompleted;
          state.selectedTask.status = action.payload.isCompleted ? 'COMPLETED' : 'TODO';
          state.selectedTask.completedAt = action.payload.completedAt || undefined;
        }
      })
      // Toggle important
      .addCase(toggleTaskImportant.fulfilled, (state, action) => {
        const task = state.tasks.find(t => t.id === action.payload.taskId);
        if (task) {
          task.isImportant = action.payload.isImportant;
        }
        if (state.selectedTask?.id === action.payload.taskId) {
          state.selectedTask.isImportant = action.payload.isImportant;
        }
      })
      // Toggle my day
      .addCase(toggleTaskMyDay.fulfilled, (state, action) => {
        const task = state.tasks.find(t => t.id === action.payload.taskId);
        if (task) {
          task.isMyDay = action.payload.isMyDay;
        }
        if (state.selectedTask?.id === action.payload.taskId) {
          state.selectedTask.isMyDay = action.payload.isMyDay;
        }
      });
  },
});

export const {
  setActiveCategory,
  setSelectedTask,
  setFilters,
  clearFilters,
  clearError,
} = taskSlice.actions;

export default taskSlice.reducer;
