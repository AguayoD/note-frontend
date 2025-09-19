'use client';

import { useState } from 'react';
import { useNotes } from '@/lib/hooks/useNotes';
import CustomInput from '@/components/ui/CustomInput';
import CustomButton from '@/components/ui/CustomButton';

export const NotesForm = ({ note, onSuccess, onCancel }) => {
  const { createNote, updateNote } = useNotes();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: note?.title || '',
    content: note?.content || '',
    category: note?.category || 'general',
    tags: note?.tags?.join(', ') || '',
    priority: note?.priority || 'medium',
    isPinned: note?.isPinned || false,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const noteData = {
        ...formData,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      };

      if (note) {
        await updateNote(note.id, noteData);
      } else {
        await createNote(noteData);
      }
      
      onSuccess();
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <CustomInput
        label="Title"
        name="title"
        value={formData.title}
        onChange={(e) => handleChange('title', e.target.value)}
        placeholder="Enter note title"
        required
      />

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Content
        </label>
        <textarea
          value={formData.content}
          onChange={(e) => handleChange('content', e.target.value)}
          rows={4}
          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
          placeholder="Enter note content"
          required
        />
      </div>

      <CustomInput
        label="Category"
        name="category"
        value={formData.category}
        onChange={(e) => handleChange('category', e.target.value)}
        placeholder="e.g., work, personal"
      />

      <CustomInput
        label="Tags (comma-separated)"
        name="tags"
        value={formData.tags}
        onChange={(e) => handleChange('tags', e.target.value)}
        placeholder="work, important, project"
      />

      <div>
        <label className="block text-sm font-medium text-gray-900 mb-2">
          Priority
        </label>
        <select
          value={formData.priority}
          onChange={(e) => handleChange('priority', e.target.value)}
          className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="isPinned"
          checked={formData.isPinned}
          onChange={(e) => handleChange('isPinned', e.target.checked)}
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
        <label htmlFor="isPinned" className="ml-2 block text-sm text-gray-900">
          Pin this Task
        </label>
      </div>

      <div className="flex gap-2 justify-end pt-4">
        <CustomButton
          type="secondary"
          label="Cancel"
          onClick={onCancel}
        />
        <CustomButton
          type="primary"
          label={loading ? 'Saving...' : (note ? 'Update Task' : 'Create Task')}
          onClick={handleSubmit}
        />
      </div>
    </form>
  );
};