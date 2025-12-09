import React, { useState, useEffect } from 'react';
import { X, User } from 'lucide-react';

function UserManager({ users, onSave, onDelete, darkMode, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState('');
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setAvatar(editingUser.avatar || '');
    } else {
      setName('');
      setEmail('');
      setAvatar('');
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    onSave({
      name: name.trim(),
      email: email.trim(),
      avatar: avatar.trim() || null,
    });

    setName('');
    setEmail('');
    setAvatar('');
    setEditingUser(null);
  };

  const handleCancel = () => {
    setName('');
    setEmail('');
    setAvatar('');
    setEditingUser(null);
  };

  return (
    <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${darkMode ? 'border-slate-700' : 'border-slate-200'} p-4`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className={`text-body font-semibold flex items-center gap-2 ${darkMode ? 'text-slate-50' : 'text-slate-900'}`}>
          <User size={18} />
          Team Members
        </h3>
        {onClose && (
          <button
            onClick={onClose}
            className={`p-1 rounded transition-colors ${darkMode ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Create/Edit Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="space-y-2 mb-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name"
            className={`w-full px-3 py-2 rounded-lg border text-body transition-colors ${
              darkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
            }`}
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className={`w-full px-3 py-2 rounded-lg border text-body transition-colors ${
              darkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
            }`}
            required
          />
          <input
            type="text"
            value={avatar}
            onChange={(e) => setAvatar(e.target.value)}
            placeholder="Avatar URL (optional)"
            className={`w-full px-3 py-2 rounded-lg border text-body transition-colors ${
              darkMode 
                ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
                : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
            }`}
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 px-4 py-2 rounded-lg text-body font-medium border transition-all bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
          >
            {editingUser ? 'Update' : 'Add'} Member
          </button>
          {editingUser && (
            <button
              type="button"
              onClick={handleCancel}
              className={`px-4 py-2 rounded-lg text-body font-medium border transition-all ${
                darkMode
                  ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Users List */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {users.length === 0 ? (
          <div className={`text-center py-4 text-caption ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            No team members yet
          </div>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className={`flex items-center justify-between p-2 rounded-lg ${
                darkMode ? 'bg-slate-900' : 'bg-slate-50'
              }`}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-8 h-8 rounded-full"
                  />
                ) : (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-200 text-slate-700'
                  }`}>
                    <User size={16} />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className={`text-body font-medium truncate ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    {user.name}
                  </div>
                  <div className={`text-caption truncate ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {user.email}
                  </div>
                </div>
              </div>
              {onDelete && (
                <button
                  onClick={() => onDelete(user.id)}
                  className={`p-1 rounded transition-colors ${
                    darkMode ? 'text-slate-400 hover:text-red-400 hover:bg-slate-800' : 'text-slate-600 hover:text-red-600 hover:bg-slate-100'
                  }`}
                  title="Delete"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserManager;

