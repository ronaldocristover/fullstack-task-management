import React, { useState } from 'react';
import { Paperclip, X, Download } from 'lucide-react';

function AttachmentList({ attachments, taskId, onUpload, onDelete, darkMode }) {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // For now, we'll use a simple approach
      // In production, you'd use FormData for multipart upload
      const reader = new FileReader();
      reader.onload = async () => {
        // For demo, we'll store as base64. In production, upload to server
        const fileData = {
          filename: file.name,
          filepath: `temp/${Date.now()}-${file.name}`,
          fileSize: file.size,
          mimeType: file.type,
        };

        if (onUpload) {
          await onUpload(taskId, fileData);
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('Error uploading file:', error);
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <h4 className={`text-body font-semibold flex items-center gap-2 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
          <Paperclip size={16} />
          Attachments ({attachments?.length || 0})
        </h4>
        <label className={`px-3 py-1.5 rounded-lg text-caption font-medium border transition-all cursor-pointer ${darkMode
            ? 'bg-slate-700 text-slate-200 border-slate-600 hover:bg-slate-600'
            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}>
          <input
            type="file"
            onChange={handleFileSelect}
            className="hidden"
            disabled={isUploading}
          />
          {isUploading ? 'Uploading...' : 'Upload'}
        </label>
      </div>

      {attachments && attachments.length > 0 && (
        <div className="space-y-2">
          {attachments.map((attachment) => (
            <div
              key={attachment.id}
              className={`flex items-center justify-between p-2 rounded-lg border ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'
                }`}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <Paperclip size={14} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
                <span className={`text-body truncate ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  {attachment.filename}
                </span>
                <span className={`text-caption ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                  ({(attachment.fileSize / 1024).toFixed(1)} KB)
                </span>
              </div>
              <div className="flex gap-1">
                <a
                  href={`/api/attachments/${attachment.id}/download`}
                  download={attachment.filename}
                  className={`p-1.5 rounded transition-colors ${darkMode ? 'text-slate-400 hover:text-blue-400 hover:bg-slate-700' : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                    }`}
                  title="Download"
                >
                  <Download size={14} />
                </a>
                {onDelete && (
                  <button
                    onClick={() => onDelete(attachment.id)}
                    className={`p-1.5 rounded transition-colors ${darkMode ? 'text-slate-400 hover:text-red-400 hover:bg-slate-700' : 'text-slate-600 hover:text-red-600 hover:bg-slate-100'
                      }`}
                    title="Delete"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AttachmentList;

