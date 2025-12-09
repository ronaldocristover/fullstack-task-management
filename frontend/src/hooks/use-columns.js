import { useState, useEffect } from 'react';
import { columnService } from '../services';
import toast from 'react-hot-toast';

/**
 * Custom hook for column management
 * Manages column state and provides column methods
 */
export const useColumns = (currentWorkspace) => {
  const [columns, setColumns] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Fetch columns for current workspace
   */
  const fetchColumns = async () => {
    if (!currentWorkspace) return;

    setIsLoading(true);
    try {
      const data = await columnService.getAll(currentWorkspace.id);
      console.log('Fetch columns response:', data);
      // Ensure data is an array
      const columnsArray = Array.isArray(data) ? data : [];
      // Sort by order
      const sorted = columnsArray.sort((a, b) => (a.order || 0) - (b.order || 0));
      setColumns(sorted);
    } catch (error) {
      console.error('Error fetching columns:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Failed to load columns';
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Create new column
   * @param {Object} data - Column data
   */
  const createColumn = async (data) => {
    try {
      const response = await columnService.create({
        ...data,
        workspaceId: currentWorkspace.id,
      });
      // Handle both response formats
      const column = response?.data || response;
      console.log('Create column response:', { response, column });
      setColumns((prev) => [...prev, column].sort((a, b) => (a.order || 0) - (b.order || 0)));
      toast.success('Column created successfully');
      return column;
    } catch (error) {
      console.error('Error creating column:', error);
      toast.error('Failed to create column');
      throw error;
    }
  };

  /**
   * Update column
   * @param {string} id - Column ID
   * @param {Object} data - Column data
   */
  const updateColumn = async (id, data) => {
    try {
      const response = await columnService.update(id, data);
      // Handle both response formats
      const column = response?.data || response;
      console.log('Update column response:', { response, column });
      setColumns((prev) =>
        prev.map((c) => (c.id === id ? column : c)).sort((a, b) => (a.order || 0) - (b.order || 0))
      );
      toast.success('Column updated successfully');
      return column;
    } catch (error) {
      console.error('Error updating column:', error);
      toast.error('Failed to update column');
      throw error;
    }
  };

  /**
   * Delete column
   * @param {string} id - Column ID
   */
  const deleteColumn = async (id) => {
    try {
      await columnService.delete(id);
      setColumns((prev) => prev.filter((c) => c.id !== id));
      toast.success('Column deleted successfully');
    } catch (error) {
      console.error('Error deleting column:', error);
      toast.error('Failed to delete column');
      throw error;
    }
  };

  /**
   * Reorder columns
   * @param {Array} newOrder - Array of column IDs in new order
   */
  const reorderColumns = async (newOrder) => {
    try {
      const columnsToUpdate = newOrder.map((id, index) => ({
        id,
        order: index,
      }));
      const response = await columnService.reorder(columnsToUpdate);
      console.log('Reorder columns response:', response);
      // Backend returns updated columns array
      const reorderedColumns = Array.isArray(response) ? response : [];
      if (reorderedColumns.length > 0) {
        setColumns(reorderedColumns);
      } else {
        // Fallback: Optimistically update local state
        const reordered = newOrder
          .map((id) => columns.find((c) => c.id === id))
          .filter(Boolean)
          .map((col, index) => ({ ...col, order: index }));
        setColumns(reordered);
      }
    } catch (error) {
      console.error('Error reordering columns:', error);
      toast.error('Failed to reorder columns');
      // Revert by refetching
      await fetchColumns();
      throw error;
    }
  };

  // Fetch columns when workspace changes
  useEffect(() => {
    if (currentWorkspace) {
      fetchColumns();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentWorkspace]);

  return {
    columns,
    isLoading,
    fetchColumns,
    createColumn,
    updateColumn,
    deleteColumn,
    reorderColumns,
  };
};

