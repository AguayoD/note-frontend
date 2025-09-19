'use client';

import { useState } from 'react';
import { useNotes } from '@/lib/hooks/useNotes';
import CustomModal from '@/components/ui/CustomModal';
import { NotesForm } from './NotesForm';
import { NotesCard } from './NotesCard';
import CustomHeader from '@/components/ui/CustomHeader';
import CustomButton from '@/components/ui/CustomButton';

export const NotesGrid = () => {
  const { notes, loading, error, deleteNote, refetch } = useNotes();
  const [selectedNote, setSelectedNote] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEdit = (note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this note?')) {
      try {
        await deleteNote(id);
      } catch (err) {
        alert('Error deleting note: ' + err.message);
      }
    }
  };

  const handleModalClose = () => {
    setSelectedNote(null);
    setIsModalOpen(false);
    refetch();
  };

  if (loading) return <div className="p-4">Loading task...</div>;
  if (error) return <div className="p-4 text-red-600">Error: {error}</div>;

  return (
    <div className="container mx-auto p-4">
      <CustomHeader
        label="Task Manager"
        button={{
          isVisible: true,
          label: 'Add Task',
          onClick: () => setIsModalOpen(true)
        }}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {notes.map((note) => (
          <NotesCard
            key={note.id}
            note={note}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {isModalOpen && (
        <CustomModal
          isOpen={isModalOpen}
          label={selectedNote ? 'Edit Task' : 'Create Task'}
          content={
            <NotesForm
              note={selectedNote}
              onSuccess={handleModalClose}
              onCancel={handleModalClose}
            />
          }
        />
      )}
    </div>
  );
};