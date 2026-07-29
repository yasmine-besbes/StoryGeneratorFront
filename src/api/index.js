import api from './client';

export const favoriteApi = {
  add: (story_id, collection_id) => api.post('/favorite', { story_id, collection_id }),
  remove: (story_id) => api.delete('/favorite', { data: { story_id } }),
  getAll: () => api.get('/favorites'),
};

export const collectionApi = {
  getAll: () => api.get('/collections'),
  create: (name) => api.post('/collections', { name }),
  remove: (id) => api.delete(`/collections/${id}`),
};

export const promptApi = {
  getAll: () => api.get('/prompts'),
  create: (data) => api.post('/prompts', data),
  update: (id, data) => api.put(`/prompts/${id}`, data),
  remove: (id) => api.delete(`/prompts/${id}`),
};

export const feedbackApi = {
  create: (data) => api.post('/feedback', data),
};

export const dashboardApi = {
  get: () => api.get('/dashboard'),
};

export const recommendationApi = {
  refresh: () => api.get('/recommendations'),
  getCached: () => api.get('/recommendations/cached'),
};

export const adminApi = {
  getUsers: () => api.get('/admin/users'),
  blockUser: (id) => api.put(`/admin/users/${id}/block`),
  unblockUser: (id) => api.put(`/admin/users/${id}/unblock`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  changeRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }),
  getStats: () => api.get('/admin/stats'),
};
