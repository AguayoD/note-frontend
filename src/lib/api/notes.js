const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

export const notesApi = {
  getAllNotes: async (params = {}) => {
    const queryParams = new URLSearchParams();
    
    Object.keys(params).forEach(key => {
      if (params[key] !== undefined && params[key] !== null) {
        queryParams.append(key, params[key]);
      }
    });

    const response = await fetch(`${API_BASE_URL}/notes?${queryParams}`);
    return handleResponse(response);
  },

  getNoteById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`);
    return handleResponse(response);
  },

  createNote: async (noteData) => {
    const response = await fetch(`${API_BASE_URL}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noteData),
    });
    return handleResponse(response);
  },

  updateNote: async (id, noteData) => {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(noteData),
    });
    return handleResponse(response);
  },

  deleteNote: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
      method: 'DELETE',
    });
    return handleResponse(response);
  },

  searchNotes: async (query) => {
    const response = await fetch(`${API_BASE_URL}/notes/search?q=${encodeURIComponent(query)}`);
    return handleResponse(response);
  },

  getCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/notes/categories`);
    return handleResponse(response);
  },

  getNotesByCategory: async (category) => {
    const response = await fetch(`${API_BASE_URL}/notes/category/${category}`);
    return handleResponse(response);
  },

  togglePinNote: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notes/${id}/pin`, {
      method: 'PATCH',
    });
    return handleResponse(response);
  },

  toggleArchiveNote: async (id) => {
    const response = await fetch(`${API_BASE_URL}/notes/${id}/archive`, {
      method: 'PATCH',
    });
    return handleResponse(response);
  },
};