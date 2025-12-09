import { useState, useEffect } from 'react';
import { storage } from '../utils/storage';
import { workspaceService } from '../services';
import toast from 'react-hot-toast';

/**
 * Custom hook for workspace management
 * Manages workspace state and provides workspace methods
 */
export const useWorkspace = (isAuthenticated) => {
  const [workspaces, setWorkspaces] = useState([]);
  const [currentWorkspace, setCurrentWorkspace] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Fetch all workspaces for current user
   */
  const fetchWorkspaces = async () => {
    if (!isAuthenticated) return;

    setIsLoading(true);
    try {
      const data = await workspaceService.getAll();
      console.log('Fetch workspaces response:', data);
      // Ensure data is an array
      const workspacesArray = Array.isArray(data) ? data : (data?.data || []);
      setWorkspaces(workspacesArray);

      // Auto-select workspace if available
      if (workspacesArray.length > 0 && !currentWorkspace) {
        const savedWorkspaceId = storage.get('current_workspace_id');
        const workspace = savedWorkspaceId
          ? workspacesArray.find((w) => w.id === savedWorkspaceId)
          : workspacesArray[0];
        if (workspace) {
          setCurrentWorkspace(workspace);
          storage.set('current_workspace_id', workspace.id);
        }
      } else if (workspacesArray.length === 0) {
        // Create default workspace if none exists
        await createWorkspace({ name: 'My Workspace', description: null, backgroundImage: null });
      }
    } catch (error) {
      console.error('Error fetching workspaces:', error);
      toast.error('Failed to load workspaces');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Create new workspace
   * @param {Object} data - Workspace data
   */
  const createWorkspace = async (data) => {
    try {
      const response = await workspaceService.create(data);
      // Handle both response formats
      const workspace = response?.data || response;
      console.log('Create workspace response:', { response, workspace });
      setWorkspaces((prev) => [...prev, workspace]);
      setCurrentWorkspace(workspace);
      storage.set('current_workspace_id', workspace.id);
      toast.success('Workspace created successfully');
      return workspace;
    } catch (error) {
      console.error('Error creating workspace:', error);
      toast.error('Failed to create workspace');
      throw error;
    }
  };

  /**
   * Update workspace
   * @param {string} id - Workspace ID
   * @param {Object} data - Workspace data
   */
  const updateWorkspace = async (id, data) => {
    try {
      const response = await workspaceService.update(id, data);
      // Handle both response formats
      const workspace = response?.data || response;
      console.log('Update workspace response:', { response, workspace });
      setWorkspaces((prev) =>
        prev.map((w) => (w.id === id ? workspace : w))
      );
      if (currentWorkspace?.id === id) {
        setCurrentWorkspace(workspace);
      }
      toast.success('Workspace updated successfully');
      return workspace;
    } catch (error) {
      console.error('Error updating workspace:', error);
      toast.error('Failed to update workspace');
      throw error;
    }
  };

  /**
   * Delete workspace
   * @param {string} id - Workspace ID
   */
  const deleteWorkspace = async (id) => {
    try {
      await workspaceService.delete(id);
      setWorkspaces((prev) => prev.filter((w) => w.id !== id));
      if (currentWorkspace?.id === id) {
        const remaining = workspaces.filter((w) => w.id !== id);
        if (remaining.length > 0) {
          setCurrentWorkspace(remaining[0]);
          storage.set('current_workspace_id', remaining[0].id);
        } else {
          setCurrentWorkspace(null);
          storage.remove('current_workspace_id');
        }
      }
      toast.success('Workspace deleted successfully');
    } catch (error) {
      console.error('Error deleting workspace:', error);
      toast.error('Failed to delete workspace');
      throw error;
    }
  };

  /**
   * Select workspace
   * @param {Object} workspace - Workspace object
   */
  const selectWorkspace = (workspace) => {
    setCurrentWorkspace(workspace);
    storage.set('current_workspace_id', workspace.id);
  };

  // Fetch workspaces when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      fetchWorkspaces();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  return {
    workspaces,
    currentWorkspace,
    isLoading,
    fetchWorkspaces,
    createWorkspace,
    updateWorkspace,
    deleteWorkspace,
    selectWorkspace,
  };
};

