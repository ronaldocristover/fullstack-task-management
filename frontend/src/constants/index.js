// Priority constants
export const PRIORITIES = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low'
};

// Priority color mapping
export const PRIORITY_COLORS = {
  [PRIORITIES.HIGH]: '#EF4444', // Red
  [PRIORITIES.MEDIUM]: '#F59E0B', // Yellow
  [PRIORITIES.LOW]: '#10B981' // Green
};

// Common task tags
export const COMMON_TAGS = [
  'bug',
  'feature',
  'hotfix',
  'refactor',
  'documentation',
  'testing'
];

// Task color options
export const TASK_COLORS = [
  null,
  '#3B82F6', // Primary blue
  '#EF4444', // Red
  '#F59E0B', // Yellow
  '#10B981', // Green
];

// Column color themes
export const COLUMN_COLORS = {
  'backlog': {
    bg: 'bg-white dark:bg-slate-900',
    border: 'border-slate-200 dark:border-slate-700',
    header: 'bg-slate-100 dark:bg-slate-800'
  },
  'inprogress': {
    bg: 'bg-white dark:bg-slate-900',
    border: 'border-slate-200 dark:border-slate-700',
    header: 'bg-blue-50 dark:bg-blue-950/30'
  },
  'done': {
    bg: 'bg-white dark:bg-slate-900',
    border: 'border-slate-200 dark:border-slate-700',
    header: 'bg-green-50 dark:bg-green-950/30'
  },
  'default': {
    bg: 'bg-white dark:bg-slate-900',
    border: 'border-slate-200 dark:border-slate-700',
    header: 'bg-slate-100 dark:bg-slate-800'
  }
};

// API configuration
export const API_BASE_URL = 'http://localhost:5000/api';

// View modes
export const VIEW_MODES = {
  KANBAN: 'kanban',
  TABLE: 'table'
};

// Sort directions
export const SORT_DIRECTIONS = {
  ASC: 'asc',
  DESC: 'desc'
};

// Default values
export const DEFAULT_PRIORITY = PRIORITIES.MEDIUM;
export const DEFAULT_VIEW_MODE = VIEW_MODES.KANBAN;

