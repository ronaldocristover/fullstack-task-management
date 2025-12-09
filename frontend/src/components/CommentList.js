import React, { useState, useEffect } from 'react';
import { MessageSquare, Edit, Trash2, Send } from 'lucide-react';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

function CommentList({ taskId, darkMode, currentUserName = 'You' }) {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editingContent, setEditingContent] = useState('');

  useEffect(() => {
    if (taskId) {
      fetchComments();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [taskId]);

  const fetchComments = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/tasks/${taskId}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await axios.post(`${API_BASE_URL}/tasks/${taskId}/comments`, {
        authorName: currentUserName,
        content: newComment.trim(),
      });
      setNewComment('');
      await fetchComments();
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const handleUpdateComment = async (commentId) => {
    if (!editingContent.trim()) return;

    try {
      await axios.put(`${API_BASE_URL}/comments/${commentId}`, {
        content: editingContent.trim(),
      });
      setEditingCommentId(null);
      setEditingContent('');
      await fetchComments();
    } catch (error) {
      console.error('Error updating comment:', error);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) return;

    try {
      await axios.delete(`${API_BASE_URL}/comments/${commentId}`);
      await fetchComments();
    } catch (error) {
      console.error('Error deleting comment:', error);
    }
  };

  return (
    <div className="space-y-4">
      <h3 className={`text-body font-semibold flex items-center gap-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
        <MessageSquare size={18} />
        Comments ({comments.length})
      </h3>

      {/* Add Comment Form */}
      <form onSubmit={handleAddComment} className="flex gap-2">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className={`flex-1 px-4 py-2 rounded-lg border text-body transition-colors ${
            darkMode 
              ? 'bg-slate-800 border-slate-700 text-slate-200 placeholder-slate-500 focus:border-slate-600 focus:outline-none' 
              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-slate-300 focus:outline-none'
          }`}
        />
        <button
          type="submit"
          className={`px-4 py-2 rounded-lg text-body font-medium border transition-all flex items-center gap-2 ${
            darkMode
              ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
              : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
          }`}
        >
          <Send size={16} />
          <span>Post</span>
        </button>
      </form>

      {/* Comments List */}
      <div className="space-y-3 max-h-64 overflow-y-auto">
        {comments.length === 0 ? (
          <div className={`text-center py-4 text-caption ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            No comments yet
          </div>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className={`p-3 rounded-lg border ${
                darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'
              }`}
            >
              {editingCommentId === comment.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editingContent}
                    onChange={(e) => setEditingContent(e.target.value)}
                    className={`w-full px-3 py-2 rounded-lg border text-body transition-colors ${
                      darkMode 
                        ? 'bg-slate-900 border-slate-700 text-slate-200 focus:border-slate-600 focus:outline-none' 
                        : 'bg-white border-slate-200 text-slate-900 focus:border-slate-300 focus:outline-none'
                    }`}
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleUpdateComment(comment.id)}
                      className={`px-3 py-1.5 rounded-lg text-caption font-medium border transition-all ${
                        darkMode
                          ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                          : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600'
                      }`}
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setEditingCommentId(null);
                        setEditingContent('');
                      }}
                      className={`px-3 py-1.5 rounded-lg text-caption font-medium border transition-all ${
                        darkMode
                          ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-body font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                          {comment.authorName}
                        </span>
                        <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                          {new Date(comment.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </span>
                      </div>
                      <p className={`text-body whitespace-pre-wrap ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                        {comment.content}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          setEditingCommentId(comment.id);
                          setEditingContent(comment.content);
                        }}
                        className={`p-1.5 rounded transition-colors ${
                          darkMode ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-700' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                        }`}
                        title="Edit"
                      >
                        <Edit size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteComment(comment.id)}
                        className={`p-1.5 rounded transition-colors ${
                          darkMode ? 'text-slate-400 hover:text-red-400 hover:bg-slate-700' : 'text-slate-600 hover:text-red-600 hover:bg-slate-100'
                        }`}
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default CommentList;

