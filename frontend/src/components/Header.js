import React, { useState } from 'react';
import { Moon, Sun, Search, Home, List, Briefcase, User, LogOut, Menu, X } from 'lucide-react';

function Header({
  currentUser,
  onLogout,
  onToggleSearch,
  onToggleDarkMode,
  darkMode = false,
  isSearchOpen = false,
  onCloseSearch,
  filters,
  onFiltersChange,
  columns,
  SearchFilterBar,
  currentView = 'workspace',
  onViewChange
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  return (
    <header className={`sticky top-0 z-50 mb-8 transition-all duration-200 ${
      darkMode 
        ? 'bg-slate-900/95 backdrop-blur-sm border-b border-slate-700' 
        : 'bg-white/95 backdrop-blur-sm border-b border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Header */}
        <div className="flex items-center justify-between h-16">
          {/* Left Section: Title & Workspace */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                darkMode
                  ? 'text-slate-300 hover:bg-slate-800'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            {/* Title */}
            <div className="flex-shrink-0">
              <h1 className={`text-xl sm:text-2xl font-bold ${
                darkMode ? 'text-slate-50' : 'text-slate-900'
              }`}>
                Task Management
              </h1>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:flex items-center gap-1 border-r pr-4 mr-4 border-slate-200 dark:border-slate-700">
            <button
              onClick={() => onViewChange && onViewChange('home')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                currentView === 'home'
                  ? darkMode
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : darkMode
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
                    : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Home size={18} />
              <span>Home</span>
            </button>
            <button
              onClick={() => onViewChange && onViewChange('my-tasks')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                currentView === 'my-tasks'
                  ? darkMode
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : darkMode
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
                    : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <List size={18} />
              <span>My Tasks</span>
            </button>
            <button
              onClick={() => onViewChange && onViewChange('workspace')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                currentView === 'workspace'
                  ? darkMode
                    ? 'bg-blue-600 text-white'
                    : 'bg-blue-600 text-white'
                  : darkMode
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
                    : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Briefcase size={18} />
              <span>Workspace</span>
            </button>
          </div>

          {/* Right Section: Actions */}
          <div className="flex items-center gap-2">
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-2">
              {/* Search */}
              <button
                onClick={onToggleSearch}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  darkMode
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
                title="Search (Press /)"
              >
                <Search size={20} />
              </button>

              {/* Dark Mode Toggle */}
              <button
                onClick={onToggleDarkMode}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  darkMode
                    ? 'text-slate-300 hover:bg-slate-800 hover:text-slate-50'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
                title="Toggle Dark Mode"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* User Menu */}
              {currentUser && (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                      darkMode
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-7 h-7 rounded-full"
                      />
                    ) : (
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
                        darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'
                      }`}>
                        <User size={16} />
                      </div>
                    )}
                    <span className="hidden lg:inline text-sm font-medium max-w-[120px] truncate">
                      {currentUser.name}
                    </span>
                  </button>
                  {isUserMenuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsUserMenuOpen(false)}
                      />
                      <div className={`absolute right-0 mt-2 w-48 rounded-lg border shadow-lg z-20 ${
                        darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'
                      }`}>
                        <div className={`px-4 py-3 border-b ${
                          darkMode ? 'border-slate-700' : 'border-slate-200'
                        }`}>
                          <p className={`text-sm font-medium ${
                            darkMode ? 'text-slate-300' : 'text-slate-900'
                          }`}>
                            {currentUser.name}
                          </p>
                          <p className={`text-xs ${
                            darkMode ? 'text-slate-400' : 'text-slate-600'
                          }`}>
                            {currentUser.email}
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            onLogout();
                            setIsUserMenuOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2 text-sm hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2 ${
                            darkMode ? 'text-red-400' : 'text-red-600'
                          }`}
                        >
                          <LogOut size={16} />
                          Logout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Actions - Simplified */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={onToggleSearch}
                className={`p-2 rounded-lg ${
                  darkMode ? 'text-slate-300' : 'text-slate-700'
                }`}
              >
                <Search size={20} />
              </button>
              {currentUser && (
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="p-1"
                >
                  {currentUser.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'
                    }`}>
                      <User size={18} />
                    </div>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`lg:hidden py-4 border-t ${
            darkMode ? 'border-slate-700' : 'border-slate-200'
          }`}>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  onViewChange && onViewChange('home');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left ${
                  currentView === 'home'
                    ? darkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-600 text-white'
                    : darkMode
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Home size={20} />
                <span>Home</span>
              </button>
              <button
                onClick={() => {
                  onViewChange && onViewChange('my-tasks');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left ${
                  currentView === 'my-tasks'
                    ? darkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-600 text-white'
                    : darkMode
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <List size={20} />
                <span>My Tasks</span>
              </button>
              <button
                onClick={() => {
                  onViewChange && onViewChange('workspace');
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left ${
                  currentView === 'workspace'
                    ? darkMode
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-600 text-white'
                    : darkMode
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Briefcase size={20} />
                <span>Workspace</span>
              </button>
              <button
                onClick={() => {
                  onToggleDarkMode();
                  setIsMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left ${
                  darkMode
                    ? 'text-slate-300 hover:bg-slate-800'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                <span>Toggle Dark Mode</span>
              </button>
              {currentUser && (
                <button
                  onClick={() => {
                    onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left ${
                    darkMode
                      ? 'text-red-400 hover:bg-red-900/20'
                      : 'text-red-600 hover:bg-red-50'
                  }`}
                >
                  <LogOut size={20} />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Search Bar */}
        {isSearchOpen && SearchFilterBar && (
          <div className={`py-4 border-t ${
            darkMode ? 'border-slate-700' : 'border-slate-200'
          }`}>
            <SearchFilterBar
              filters={filters}
              onFiltersChange={onFiltersChange}
              columns={columns}
              darkMode={darkMode}
              onClose={onCloseSearch}
            />
          </div>
        )}

        {/* Keyboard Shortcuts Hint */}
        <div className={`hidden md:block text-xs text-center py-2 border-t ${
          darkMode ? 'border-slate-700 text-slate-500' : 'border-slate-200 text-slate-500'
        }`}>
          Press <kbd className={`px-2 py-0.5 rounded border ${
            darkMode ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}>N</kbd> for new task, <kbd className={`px-2 py-0.5 rounded border ${
            darkMode ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}>/</kbd> for search, <kbd className={`px-2 py-0.5 rounded border ${
            darkMode ? 'bg-slate-800 text-slate-300 border-slate-700' : 'bg-slate-100 text-slate-700 border-slate-200'
          }`}>Esc</kbd> to close
        </div>
      </div>
    </header>
  );
}

export default Header;

