import React, { useState, useEffect, useCallback } from 'react';
import { DragDropContext } from 'react-beautiful-dnd';
import { Toaster } from 'react-hot-toast';
import { Moon, Sun, Search, Download, Archive, LayoutGrid, Table, Plus, User, LogOut, ChevronDown } from 'lucide-react';
import KanbanBoard from './components/KanbanBoard';
import TableView from './components/TableView';
import TaskModal from './components/TaskModal';
import ColumnModal from './components/ColumnModal';
import SearchFilterBar from './components/SearchFilterBar';
import ArchiveModal from './components/ArchiveModal';
import TaskDetailModal from './components/TaskDetailModal';
import WorkspaceSelector from './components/WorkspaceSelector';
import WorkspaceModal from './components/WorkspaceModal';
import UserManager from './components/UserManager';
import LoginPage from './components/LoginPage';
import Header from './components/Header';
import HomeView from './components/HomeView';
import { storage } from './utils/storage';
import { getButtonClass } from './utils/buttonStyles';
import { useAuth, useWorkspace, useTasks, useColumns, useDarkMode } from './hooks';
import { attachmentService, labelService, userService } from './services';
import toast from 'react-hot-toast';
import { DEFAULT_VIEW_MODE } from './constants';

// Import API service to initialize interceptors
import './services/api';

function App() {
  // Local state (must be defined before hooks that use them)
  const [filters, setFilters] = useState({
    search: '',
    priority: '',
    tag: '',
    status: ''
  });
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);
  const [editingWorkspace, setEditingWorkspace] = useState(null);
  const [labels, setLabels] = useState([]);
  const [users, setUsers] = useState([]);
  const [isUserManagerOpen, setIsUserManagerOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isArchiveModalOpen, setIsArchiveModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isTaskDetailModalOpen, setIsTaskDetailModalOpen] = useState(false);
  const [viewingTask, setViewingTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedColumnId, setSelectedColumnId] = useState(null);
  const [viewMode, setViewMode] = useState(storage.get('kanban_view_mode', DEFAULT_VIEW_MODE));
  const [sortConfig, setSortConfig] = useState({ field: null, direction: 'asc' });
  const [currentView, setCurrentView] = useState('workspace'); // 'home', 'my-tasks', 'workspace'
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);

  // Custom hooks
  const { isAuthenticated, currentUser, isLoading: authLoading, login: handleLogin, logout: handleLogout } = useAuth();
  const { workspaces, currentWorkspace, createWorkspace, updateWorkspace, selectWorkspace } = useWorkspace(isAuthenticated);
  const { tasks, archivedTasks, createTask, updateTask, deleteTask, archiveTask, unarchiveTask, reorderTasks, fetchTasks } = useTasks(currentWorkspace, filters);
  const { columns, createColumn, deleteColumn, reorderColumns, fetchColumns } = useColumns(currentWorkspace);
  const { darkMode, toggleDarkMode } = useDarkMode();

  // Fetch labels and users when workspace changes
  useEffect(() => {
    if (currentWorkspace) {
      fetchLabels();
      fetchUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentWorkspace]);

  // Handle task sharing - open task from URL parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const taskId = urlParams.get('task');

    if (taskId && isAuthenticated && tasks.length > 0) {
      const task = tasks.find(t => t.id === taskId);
      if (task) {
        setViewingTask(task);
        setIsTaskDetailModalOpen(true);
        // Clean up URL
        window.history.replaceState({}, '', window.location.pathname);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks, isAuthenticated]);

  useEffect(() => {
    // Keyboard shortcuts
    const handleKeyDown = (e) => {
      // Prevent shortcuts when typing in inputs
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        return;
      }

      if (e.key === 'n' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        handleAddTask(null);
      } else if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsTaskModalOpen(false);
        setIsColumnModalOpen(false);
        setIsArchiveModalOpen(false);
        setIsTaskDetailModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  const fetchLabels = async () => {
    if (!currentWorkspace) return;

    try {
      const data = await labelService.getAll(currentWorkspace.id);
      setLabels(data);
    } catch (error) {
      console.error('Error fetching labels:', error);
    }
  };

  const fetchUsers = async () => {
    if (!currentWorkspace) return;

    try {
      const data = await userService.getAll(currentWorkspace.id);
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const handleAddTask = (columnId) => {
    setSelectedColumnId(columnId);
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleQuickAddTask = async (columnId, title) => {
    if (!currentWorkspace) {
      toast.error('Please select a workspace first');
      return;
    }

    try {
      await createTask({
        title,
        columnId,
        priority: 'Medium',
        tags: [],
        description: '',
        dueDate: null,
        estimatedTime: null,
        actualTime: 0,
        subtasks: [],
        notes: '',
        color: null
      });
    } catch (error) {
      console.error('Error creating quick task:', error);
    }
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setSelectedColumnId(null);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    if (!currentWorkspace) {
      toast.error('Please select a workspace first');
      return;
    }

    try {
      if (editingTask) {
        await updateTask(editingTask.id, taskData);
      } else {
        await createTask({
          ...taskData,
          columnId: selectedColumnId || columns[0]?.id
        });
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
      setSelectedColumnId(null);
    } catch (error) {
      // Error already handled in hooks
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(taskId);
    }
  };

  const handleArchiveTask = async (taskId) => {
    await archiveTask(taskId);
  };

  const handleUnarchiveTask = async (taskId) => {
    await unarchiveTask(taskId);
  };

  const handleAddColumn = () => {
    setIsColumnModalOpen(true);
  };

  const handleSaveColumn = async (columnName) => {
    try {
      await createColumn({ name: columnName });
      setIsColumnModalOpen(false);
    } catch (error) {
      // Error already handled in hooks
    }
  };

  const handleDeleteColumn = async (columnId) => {
    if (window.confirm('Are you sure you want to delete this column? All tasks will be moved to the first column.')) {
      await deleteColumn(columnId);
    }
  };

  const handleSelectWorkspace = (workspace) => {
    selectWorkspace(workspace);
  };

  const handleCreateWorkspace = async (workspaceData) => {
    try {
      await createWorkspace(workspaceData);
      setIsWorkspaceModalOpen(false);
      setEditingWorkspace(null);
    } catch (error) {
      // Error already handled in hooks
    }
  };

  const handleUpdateWorkspace = async (workspaceData) => {
    if (!editingWorkspace) return;

    try {
      await updateWorkspace(editingWorkspace.id, workspaceData);
      setIsWorkspaceModalOpen(false);
      setEditingWorkspace(null);
    } catch (error) {
      // Error already handled in hooks
    }
  };

  const handleSaveWorkspace = (workspaceData) => {
    if (editingWorkspace) {
      handleUpdateWorkspace(workspaceData);
    } else {
      handleCreateWorkspace(workspaceData);
    }
  };

  const _handleSaveLabel = async (labelData) => {
    try {
      if (labelData.id) {
        await labelService.update(labelData.id, labelData);
        toast.success('Label updated successfully');
      } else {
        await labelService.create({ ...labelData, workspaceId: currentWorkspace.id });
        toast.success('Label created successfully');
      }
      await fetchLabels();
    } catch (error) {
      console.error('Error saving label:', error);
      toast.error('Error saving label. Please try again.');
    }
  };

  const _handleDeleteLabel = async (labelId) => {
    try {
      await labelService.delete(labelId);
      toast.success('Label deleted successfully');
      await fetchLabels();
    } catch (error) {
      console.error('Error deleting label:', error);
      toast.error('Error deleting label. Please try again.');
    }
  };

  const handleAddLabelToTask = async (taskId, labelId) => {
    try {
      await labelService.addToTask(taskId, labelId);
      // Update task in local state
      // Note: This should ideally be handled by the useTasks hook
      await fetchTasks();
    } catch (error) {
      console.error('Error adding label to task:', error);
      toast.error('Error adding label. Please try again.');
    }
  };

  const handleRemoveLabelFromTask = async (taskId, labelId) => {
    try {
      await labelService.removeFromTask(taskId, labelId);
      await fetchTasks();
    } catch (error) {
      console.error('Error removing label from task:', error);
      toast.error('Error removing label. Please try again.');
    }
  };

  const handleUploadAttachment = async (taskId, fileData) => {
    try {
      const updatedTask = await attachmentService.upload(taskId, fileData);
      toast.success('Attachment uploaded successfully');

      // Update viewingTask if it's the same task
      if (viewingTask && viewingTask.id === taskId) {
        setViewingTask(updatedTask);
      }
      // Refresh tasks
      await fetchTasks();
    } catch (error) {
      console.error('Error uploading attachment:', error);
      toast.error('Error uploading attachment. Please try again.');
    }
  };

  const handleDeleteAttachment = async (attachmentId) => {
    try {
      const updatedTask = await attachmentService.delete(attachmentId);
      const taskId = updatedTask.id;

      toast.success('Attachment deleted successfully');

      // Update viewingTask if it's the same task
      if (viewingTask && viewingTask.id === taskId) {
        setViewingTask(updatedTask);
      }
      // Refresh tasks
      await fetchTasks();
    } catch (error) {
      console.error('Error deleting attachment:', error);
      toast.error('Error deleting attachment. Please try again.');
    }
  };

  const handleSaveUser = async (userData) => {
    try {
      if (userData.id) {
        await userService.update(userData.id, userData);
        toast.success('User updated successfully');
      } else {
        await userService.create({ ...userData, workspaceId: currentWorkspace.id });
        toast.success('User created successfully');
      }
      await fetchUsers();
    } catch (error) {
      console.error('Error saving user:', error);
      toast.error('Error saving user. Please try again.');
    }
  };

  const handleDeleteUser = async (userId) => {
    try {
      await userService.delete(userId);
      toast.success('User deleted successfully');
      await fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      toast.error('Error deleting user. Please try again.');
    }
  };

  const handleAssignUser = async (taskId, userId) => {
    try {
      await userService.assignToTask(taskId, userId);
      await fetchTasks();
    } catch (error) {
      console.error('Error assigning user:', error);
      toast.error('Error assigning user. Please try again.');
    }
  };

  const handleUnassignUser = async (taskId, userId) => {
    try {
      await userService.unassignFromTask(taskId, userId);
      await fetchTasks();
    } catch (error) {
      console.error('Error unassigning user:', error);
      toast.error('Error unassigning user. Please try again.');
    }
  };

  const handleExport = async (format = 'json') => {
    if (!currentWorkspace) {
      toast.error('Please select a workspace first');
      return;
    }

    try {
      // Import api service for export
      const { default: api } = await import('./services/api');
      const response = await api.get(`/export?format=${format}&workspaceId=${currentWorkspace.id}`, {
        responseType: format === 'csv' ? 'blob' : 'json'
      });

      if (format === 'csv') {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `kanban-export.${format}`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        const dataStr = JSON.stringify(response.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = window.URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `kanban-export.${format}`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      }

      toast.success(`Data exported as ${format.toUpperCase()}`);
    } catch (error) {
      console.error('Error exporting data:', error);
      toast.error('Error exporting data. Please try again.');
    }
  };

  // toggleDarkMode is provided by useDarkMode hook

  const toggleViewMode = () => {
    const newMode = viewMode === 'kanban' ? 'table' : 'kanban';
    setViewMode(newMode);
    storage.set('kanban_view_mode', newMode);
    toast.success(`Switched to ${newMode} view`);
  };

  const handleSort = (field) => {
    let direction = 'asc';
    if (sortConfig.field === field && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ field, direction });
  };

  const getSortedTasks = () => {
    if (!sortConfig.field) return tasks;

    const sorted = [...tasks].sort((a, b) => {
      let aValue = a[sortConfig.field];
      let bValue = b[sortConfig.field];

      // Handle null/undefined values
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      // Handle dates
      if (sortConfig.field === 'dueDate') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      // Handle strings
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  };

  const onDragEnd = useCallback(async (result) => {
    const { destination, source, draggableId, type } = result;

    // Early return if no destination (drag cancelled)
    if (!destination) {
      return;
    }

    // Early return if dropped in same position
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Debug logging (only in development)
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.log('onDragEnd called:', { type, destination, source, draggableId, columnsCount: columns.length });
    }

    // Handle column reordering
    if (type === 'COLUMN') {
      // Validate that we're dropping in the columns droppable
      // Note: destination.droppableId should be "columns" for column drags
      if (destination.droppableId !== 'columns') {
        console.warn('Column drag destination is not "columns"', { destination, source, type });
        // Try to refresh columns and return
        try {
          await fetchColumns();
        } catch (e) {
          console.error('Error refreshing columns:', e);
        }
        return;
      }

      // Validate columns exist
      if (!columns || columns.length === 0) {
        console.warn('No columns available for reordering');
        // Try to fetch columns
        try {
          await fetchColumns();
        } catch (e) {
          console.error('Error fetching columns:', e);
        }
        return;
      }

      try {
        // Ensure columns are sorted before reordering
        const sortedColumns = [...columns].sort((a, b) => (a.order || 0) - (b.order || 0));

        // Validate indices
        if (source.index < 0 || source.index >= sortedColumns.length ||
          destination.index < 0 || destination.index >= sortedColumns.length) {
          console.warn('Invalid column indices', {
            source: source.index,
            destination: destination.index,
            length: sortedColumns.length,
            columns: sortedColumns.map(c => ({ id: c.id, order: c.order }))
          });
          // Refresh to get correct state
          try {
            await fetchColumns();
          } catch (e) {
            console.error('Error refreshing columns:', e);
          }
          return;
        }

        const newColumns = Array.from(sortedColumns);
        const [reorderedColumn] = newColumns.splice(source.index, 1);
        newColumns.splice(destination.index, 0, reorderedColumn);

        // Update order using hook
        const columnIds = newColumns.map(col => col.id);
        await reorderColumns(columnIds);
      } catch (error) {
        console.error('Error reordering column:', error);
        // Refresh columns on error
        try {
          await fetchColumns();
        } catch (e) {
          console.error('Error refreshing columns after reorder error:', e);
        }
        toast.error('Error reordering column. Please try again.');
      }
      return;
    }

    // Handle task reordering
    const task = tasks.find(t => t.id === draggableId);
    if (!task) return;

    const newColumnId = destination.droppableId;
    const newOrder = destination.index;

    try {
      // Optimistic update
      const updatedTasks = tasks.map(t => {
        if (t.id === draggableId) {
          return { ...t, columnId: newColumnId, order: newOrder };
        }
        return t;
      });

      // Reorder tasks in source column
      const sourceColumnTasks = updatedTasks
        .filter(t => t.columnId === source.droppableId && t.id !== draggableId)
        .sort((a, b) => a.order - b.order);
      sourceColumnTasks.forEach((t, index) => {
        if (t.order !== index) {
          const taskIndex = updatedTasks.findIndex(ut => ut.id === t.id);
          if (taskIndex !== -1) {
            updatedTasks[taskIndex].order = index;
          }
        }
      });

      // Reorder tasks in destination column
      const destColumnTasks = updatedTasks
        .filter(t => t.columnId === newColumnId)
        .sort((a, b) => {
          if (a.id === draggableId) return -1;
          if (b.id === draggableId) return 1;
          return a.order - b.order;
        });
      destColumnTasks.forEach((t, index) => {
        const taskIndex = updatedTasks.findIndex(ut => ut.id === t.id);
        if (taskIndex !== -1) {
          updatedTasks[taskIndex].order = index;
        }
      });

      // Update on server using hook
      await reorderTasks({
        taskId: draggableId,
        columnId: newColumnId,
        newOrder: newOrder
      });

      toast.success('Task moved successfully');
      await fetchTasks();
    } catch (error) {
      console.error('Error reordering task:', error);
      await fetchTasks(); // Revert on error
      toast.error('Error moving task. Please try again.');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, tasks]);

  const getTasksForColumn = (columnId) => {
    // Ensure tasks is an array
    if (!Array.isArray(tasks)) {
      console.warn('Tasks is not an array:', tasks);
      return [];
    }
    return tasks
      .filter(task => task.columnId === columnId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  };

  // Apply workspace background if set
  const workspaceStyle = currentWorkspace?.backgroundImage
    ? {
      background: currentWorkspace.backgroundImage,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }
    : {};

  // Show loading state
  if (authLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-slate-900' : 'bg-slate-50'}`}>
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className={`text-body ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return (
      <>
        <Toaster
          position="top-right"
          toastOptions={{
            className: darkMode ? 'bg-slate-900 text-slate-50 border border-slate-700' : 'bg-white text-slate-900 border border-slate-200',
            duration: 3000,
            style: {
              borderRadius: '8px',
              padding: '12px 16px',
            },
          }}
        />
        <LoginPage onLogin={handleLogin} darkMode={darkMode} />
      </>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-8 lg:p-12 transition-colors" style={workspaceStyle}>
      <Toaster
        position="top-right"
        toastOptions={{
          className: darkMode ? 'bg-slate-900 text-slate-50 border border-slate-700' : 'bg-white text-slate-900 border border-slate-200',
          duration: 3000,
          style: {
            borderRadius: '8px',
            padding: '12px 16px',
          },
        }}
      />
      <div className={`max-w-7xl mx-auto ${currentWorkspace?.backgroundImage ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm rounded-lg p-6' : ''}`}>
        <Header
          currentUser={currentUser}
          onLogout={handleLogout}
          onToggleSearch={() => setIsSearchOpen(!isSearchOpen)}
          onToggleDarkMode={toggleDarkMode}
          darkMode={darkMode}
          isSearchOpen={isSearchOpen}
          onCloseSearch={() => setIsSearchOpen(false)}
          filters={filters}
          onFiltersChange={setFilters}
          columns={columns}
          SearchFilterBar={SearchFilterBar}
          currentView={currentView}
          onViewChange={setCurrentView}
        />

        {/* Render content based on current view */}
        {currentView === 'home' && (
          <HomeView tasks={tasks} darkMode={darkMode} />
        )}

        {currentView === 'my-tasks' && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                My Tasks
              </h2>
              <button
                onClick={() => {
                  setEditingTask(null);
                  setSelectedColumnId(null);
                  setIsTaskModalOpen(true);
                }}
                className={`px-4 py-2 rounded-lg text-body font-semibold border transition-all duration-200 flex items-center gap-2 ${darkMode
                  ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  }`}
              >
                <Plus size={20} />
                <span>Add Task</span>
              </button>
            </div>
            <TableView
              tasks={getSortedTasks()}
              columns={columns}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onArchive={handleArchiveTask}
              onViewDetail={(task) => {
                setViewingTask(task);
                setIsTaskDetailModalOpen(true);
              }}
              darkMode={darkMode}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
          </div>
        )}

        {currentView === 'workspace' && (
          <div className="mb-4 space-y-4">
            {/* Workspace Selector */}
            <div className="flex items-center gap-4">
              <WorkspaceSelector
                workspaces={workspaces}
                currentWorkspace={currentWorkspace}
                onSelectWorkspace={handleSelectWorkspace}
                onCreateWorkspace={() => {
                  setEditingWorkspace(null);
                  setIsWorkspaceModalOpen(true);
                }}
                onEditWorkspace={(workspace) => {
                  setEditingWorkspace(workspace);
                  setIsWorkspaceModalOpen(true);
                }}
                darkMode={darkMode}
              />
              {currentWorkspace && (
                <div>
                  <h2 className={`text-xl font-bold ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
                    {currentWorkspace.name}
                  </h2>
                  {currentWorkspace.description && (
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {currentWorkspace.description}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                {/* View Toggle */}
                <button
                  onClick={toggleViewMode}
                  className={getButtonClass('secondary', darkMode)}
                  title={`Switch to ${viewMode === 'kanban' ? 'Table' : 'Kanban'} view`}
                >
                  {viewMode === 'kanban' ? <Table size={18} /> : <LayoutGrid size={18} />}
                  <span>Switch to {viewMode === 'kanban' ? 'Table' : 'Kanban'}</span>
                </button>

                {/* Archive */}
                <button
                  onClick={() => setIsArchiveModalOpen(true)}
                  className={getButtonClass('secondary', darkMode, false, 'relative')}
                  title="View Archived Tasks"
                >
                  <Archive size={18} />
                  <span>Archive</span>
                  {archivedTasks.length > 0 && (
                    <span className={`absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center ${darkMode ? 'bg-blue-600 text-white' : 'bg-blue-600 text-white'
                      }`}>
                      {archivedTasks.length > 9 ? '9+' : archivedTasks.length}
                    </span>
                  )}
                </button>

                {/* Export Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
                    className={getButtonClass('secondary', darkMode)}
                    title="Export Data"
                  >
                    <Download size={18} />
                    <span>Export</span>
                    <ChevronDown size={16} />
                  </button>
                  {isExportMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsExportMenuOpen(false)}
                      />
                      <div className={`absolute right-0 mt-2 w-40 rounded-lg border shadow-lg z-20 ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
                        <button
                          onClick={() => {
                            handleExport('json');
                            setIsExportMenuOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 rounded-t-lg transition-colors ${darkMode ? 'text-slate-300' : 'text-slate-700'
                            }`}
                        >
                          Export JSON
                        </button>
                        <button
                          onClick={() => {
                            handleExport('csv');
                            setIsExportMenuOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-700 rounded-b-lg transition-colors ${darkMode ? 'text-slate-300' : 'text-slate-700'
                            }`}
                        >
                          Export CSV
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Add Column */}
              <button
                onClick={handleAddColumn}
                className={getButtonClass('primary', darkMode)}
              >
                <Plus size={18} />
                <span>Add Column</span>
              </button>
            </div>
          </div>
        )}

        {currentView === 'workspace' && viewMode === 'kanban' && (
          <DragDropContext
            key="kanban-drag-drop-context"
            onDragEnd={onDragEnd}
            onDragStart={(start) => {
              // Debug: Log when drag starts to ensure Droppable is registered
              // eslint-disable-next-line no-console
              console.log('Drag started:', {
                type: start.type,
                draggableId: start.draggableId,
                source: start.source,
                columnsAvailable: columns.length,
                columns: columns.map(c => ({ id: c.id, name: c.name }))
              });
            }}
            onDragUpdate={(update) => {
              // Debug: Log drag updates
              // eslint-disable-next-line no-console
              console.log('Drag update:', {
                destination: update.destination,
                source: update.source,
                type: update.type
              });
            }}
          >
            <KanbanBoard
              key="kanban-board"
              columns={columns}
              tasks={tasks}
              getTasksForColumn={getTasksForColumn}
              onAddTask={handleAddTask}
              onQuickAddTask={handleQuickAddTask}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
              onArchiveTask={handleArchiveTask}
              onDeleteColumn={handleDeleteColumn}
              onViewTaskDetail={(task) => {
                setViewingTask(task);
                setIsTaskDetailModalOpen(true);
              }}
              darkMode={darkMode}
            />
          </DragDropContext>
        )}

        {currentView === 'workspace' && viewMode === 'table' && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-title ${darkMode ? 'text-slate-50' : 'text-slate-900'}`} style={{ fontSize: '1.5rem' }}>
                Tasks ({getSortedTasks().length})
              </h2>
              <button
                onClick={() => handleAddTask(null)}
                className={`px-4 py-2 rounded-lg text-body font-semibold border transition-all duration-200 flex items-center gap-2 ${darkMode
                  ? 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  : 'bg-blue-600 text-white border-blue-600 hover:bg-blue-700'
                  }`}
              >
                <Plus size={20} />
                <span>Add Task</span>
              </button>
            </div>
            <TableView
              tasks={getSortedTasks()}
              columns={columns}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
              onArchive={handleArchiveTask}
              onViewDetail={(task) => {
                setViewingTask(task);
                setIsTaskDetailModalOpen(true);
              }}
              darkMode={darkMode}
              onSort={handleSort}
              sortConfig={sortConfig}
            />
          </div>
        )}

        {isTaskModalOpen && (
          <TaskModal
            task={editingTask}
            columns={columns}
            selectedColumnId={selectedColumnId}
            labels={labels}
            users={users}
            onSave={handleSaveTask}
            onAddLabel={handleAddLabelToTask}
            onRemoveLabel={handleRemoveLabelFromTask}
            onAssignUser={handleAssignUser}
            onUnassignUser={handleUnassignUser}
            darkMode={darkMode}
            onClose={() => {
              setIsTaskModalOpen(false);
              setEditingTask(null);
              setSelectedColumnId(null);
            }}
          />
        )}

        {isColumnModalOpen && (
          <ColumnModal
            onSave={handleSaveColumn}
            darkMode={darkMode}
            onClose={() => setIsColumnModalOpen(false)}
          />
        )}

        {isArchiveModalOpen && (
          <ArchiveModal
            archivedTasks={archivedTasks}
            columns={columns}
            onUnarchive={handleUnarchiveTask}
            onDelete={handleDeleteTask}
            darkMode={darkMode}
            onClose={() => setIsArchiveModalOpen(false)}
          />
        )}

        {isTaskDetailModalOpen && viewingTask && (
          <TaskDetailModal
            task={viewingTask}
            columns={columns}
            onEdit={handleEditTask}
            onArchive={handleArchiveTask}
            onDelete={handleDeleteTask}
            onUploadAttachment={handleUploadAttachment}
            onDeleteAttachment={handleDeleteAttachment}
            darkMode={darkMode}
            onClose={() => {
              setIsTaskDetailModalOpen(false);
              setViewingTask(null);
            }}
          />
        )}

        {isWorkspaceModalOpen && (
          <WorkspaceModal
            workspace={editingWorkspace}
            onSave={handleSaveWorkspace}
            darkMode={darkMode}
            onClose={() => {
              setIsWorkspaceModalOpen(false);
              setEditingWorkspace(null);
            }}
          />
        )}

        {isUserManagerOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="max-w-md w-full">
              <UserManager
                users={users}
                onSave={handleSaveUser}
                onDelete={handleDeleteUser}
                darkMode={darkMode}
                onClose={() => setIsUserManagerOpen(false)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
