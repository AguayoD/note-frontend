'use client';

import CustomButton from '@/components/ui/CustomButton';

export const NotesCard = ({ note, onEdit, onDelete }) => {
  const priorityColors = {
    high: 'text-red-600',
    medium: 'text-yellow-600',
    low: 'text-green-600'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-lg text-gray-900">{note.title}</h3>
        {note.isPinned && <span className="text-yellow-500 text-lg">📌</span>}
      </div>
      
      <p className="text-gray-600 mb-3 text-sm line-clamp-3">{note.content}</p>
      
      <div className="flex flex-wrap gap-1 mb-3">
        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
          {note.category}
        </span>
        {note.tags?.map((tag, index) => (
          <span key={index} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <span className={`text-xs font-medium ${priorityColors[note.priority]}`}>
          {note.priority}
        </span>
        
        <div className="flex gap-2">
          <CustomButton
            type="primary"
            label="Edit"
            onClick={() => onEdit(note)}
          />
          <CustomButton
            type="secondary"
            label="Delete"
            onClick={() => onDelete(note.id)}
          />
        </div>
      </div>
    </div>
  );
};