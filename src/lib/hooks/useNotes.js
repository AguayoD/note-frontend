// lib/hooks/useNotes.js
'use client';

import { useState, useEffect } from 'react';
import { notesApi } from '../api/notes';

export const useNotes = (initialParams = {}) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});

  const fetchNotes = async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const response = await notesApi.getAllNotes({ ...initialParams, ...params });
      setNotes(response.data);
      setPagination(response.pagination || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return {
    notes,
    loading,
    error,
    pagination,
    refetch: fetchNotes,
    createNote: async (noteData) => {
      try {
        const response = await notesApi.createNote(noteData);
        await fetchNotes();
        return response;
      } catch (err) {
        throw err;
      }
    },
    updateNote: async (id, noteData) => {
      try {
        const response = await notesApi.updateNote(id, noteData);
        await fetchNotes();
        return response;
      } catch (err) {
        throw err;
      }
    },
    deleteNote: async (id) => {
      try {
        const response = await notesApi.deleteNote(id);
        await fetchNotes();
        return response;
      } catch (err) {
        throw err;
      }
    },
  };
  
};