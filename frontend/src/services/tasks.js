import api from './api';

export const tasksService = {
  async getTasks() {
    const response = await api.get('/tasks');
    return response.data;
  },

  async getAssignedTasks() {
    const response = await api.get('/tasks/assigned');
    return response.data;
  },

  async getCreatedTasks() {
    const response = await api.get('/tasks/created');
    return response.data;
  },

  async getTaskById(id) {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  async createTask(taskData) {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  async updateTaskStatus(id, status) {
    const response = await api.put(`/tasks/${id}/status?status=${status}`);
    return response.data;
  },

  async deleteTask(id) {
    await api.delete(`/tasks/${id}`);
  }
}; 