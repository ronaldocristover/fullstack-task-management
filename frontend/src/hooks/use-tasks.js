import { useState, useEffect } from 'react';
import { taskService } from '../services';
import toast from 'react-hot-toast';

/**
 * Custom hook for task management
 * Manages task state and provides task methods
 */
export const useTasks = (currentWorkspace, filters = {}) => {
  const [tasks, setTasks] = useState([]);
  const [archivedTasks, setArchivedTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Fetch tasks with current filters
   */
  const fetchTasks = async () => {
    if (!currentWorkspace) return;

    setIsLoading(true);
    try {
      const params = {
        workspaceId: currentWorkspace.id,
        archived: 'false',
        ...filters,
      };
      const response = await taskService.getAll(params);
      console.log('Fetch tasks response:', response);
      // Backend returns { success: true, data: [...] }
      const data = response?.data || response || [];
      const tasksArray = Array.isArray(data) ? data : [];
      setTasks(tasksArray);
    } catch (error) {
      console.error('Error fetching tasks:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Failed to load tasks';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Fetch archived tasks
   */
  const fetchArchivedTasks = async () => {
    if (!currentWorkspace) return;

    try {
      const params = {
        workspaceId: currentWorkspace.id,
        archived: 'true',
      };
      const response = await taskService.getAll(params);
      console.log('Fetch archived tasks response:', response);
      // Backend returns { success: true, data: [...] }
      const data = response?.data || response || [];
      const tasksArray = Array.isArray(data) ? data : [];
      setArchivedTasks(tasksArray);
    } catch (error) {
      console.error('Error fetching archived tasks:', error);
      toast.error('Failed to load archived tasks');
    }
  };

  /**
   * Create new task
   * @param {Object} data - Task data
   */
  const createTask = async (data) => {
    try {
      const response = await taskService.create({
        ...data,
        workspaceId: currentWorkspace.id,
      });
      // Handle both response formats
      const task = response?.data || response;
      console.log('Create task response:', { response, task });
      setTasks((prev) => [...prev, task]);
      toast.success('Task created successfully');
      return task;
    } catch (error) {
      console.error('Error creating task:', error);
      toast.error('Failed to create task');
      throw error;
    }
  };

  /**
   * Update task
   * @param {string} id - Task ID
   * @param {Object} data - Task data
   */
  const updateTask = async (id, data) => {
    try {
      const response = await taskService.update(id, data);
      // Handle both response formats
      const task = response?.data || response;
      console.log('Update task response:', { response, task });
      setTasks((prev) => prev.map((t) => (t.id === id ? task : t)));
      toast.success('Task updated successfully');
      return task;
    } catch (error) {
      console.error('Error updating task:', error);
      toast.error('Failed to update task');
      throw error;
    }
  };

  /**
   * Delete task
   * @param {string} id - Task ID
   */
  const deleteTask = async (id) => {
    try {
      await taskService.delete(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setArchivedTasks((prev) => prev.filter((t) => t.id !== id));
      toast.success('Task deleted successfully');
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error('Failed to delete task');
      throw error;
    }
  };

  /**
   * Archive task
   * @param {string} id - Task ID
   */
  const archiveTask = async (id) => {
    try {
      const response = await taskService.archive(id);
      // Handle both response formats
      const task = response?.data || response;
      console.log('Archive task response:', { response, task });
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setArchivedTasks((prev) => [...prev, task]);
      toast.success('Task archived successfully');
    } catch (error) {
      console.error('Error archiving task:', error);
      toast.error('Failed to archive task');
      throw error;
    }
  };

  /**
   * Unarchive task
   * @param {string} id - Task ID
   */
  const unarchiveTask = async (id) => {
    try {
      const response = await taskService.unarchive(id);
      // Handle both response formats
      const task = response?.data || response;
      console.log('Unarchive task response:', { response, task });
      setArchivedTasks((prev) => prev.filter((t) => t.id !== id));
      setTasks((prev) => [...prev, task]);
      toast.success('Task unarchived successfully');
    } catch (error) {
      console.error('Error unarchiving task:', error);
      toast.error('Failed to unarchive task');
      throw error;
    }
  };

  /**
   * Reorder tasks
   * @param {Object} data - { taskId, columnId, newOrder }
   */
  const reorderTasks = async (data) => {
    try {
      await taskService.reorder(data);
      // Optimistically update local state
      await fetchTasks();
    } catch (error) {
      console.error('Error reordering tasks:', error);
      toast.error('Failed to reorder tasks');
      // Revert by refetching
      await fetchTasks();
      throw error;
    }
  };

  // Fetch tasks when workspace or filters change
  useEffect(() => {
    if (currentWorkspace) {
      fetchTasks();
      fetchArchivedTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentWorkspace, filters]);

  return {
    tasks,
    archivedTasks,
    isLoading,
    fetchTasks,
    fetchArchivedTasks,
    createTask,
    updateTask,
    deleteTask,
    archiveTask,
    unarchiveTask,
    reorderTasks,
  };
};

