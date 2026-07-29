import api from './client';

export const storyGenApi = {
  generate: (params) => api.post('/story/generate', params),
  regenerate: (story_id, variation_type) => api.post('/story/regenerate', { story_id, variation_type }),
  rewrite: (story_id, selected_text, action, options) =>
    api.post('/story/rewrite', { story_id, selected_text, action, options }),
  summarize: (text) => api.post('/story/summarize', { text }),
  translate: (text, target_language) => api.post('/story/translate', { text, target_language }),
};

export const storyApi = {
  getAll: (params) => api.get('/stories', { params }),
  getOne: (id) => api.get(`/stories/${id}`),
  update: (id, data) => api.put(`/stories/${id}`, data),
  remove: (id) => api.delete(`/stories/${id}`),
  // Les routes d'export nécessitent le token JWT (header Authorization),
  // donc on ne peut pas faire un simple <a href="..."> : on télécharge le
  // blob via axios (qui injecte le token via l'intercepteur) puis on
  // déclenche le téléchargement côté navigateur.
  downloadExport: async (id, format, filename) => {
    const response = await api.get(`/stories/${id}/export/${format}`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${filename}.${format === 'markdown' ? 'md' : format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};
