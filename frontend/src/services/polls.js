import api from './api';

export const pollsService = {
  async getActivePolls() {
    const response = await api.get('/polls');
    return response.data;
  },

  async getCreatedPolls() {
    const response = await api.get('/polls/created');
    return response.data;
  },

  async getPollById(id) {
    const response = await api.get(`/polls/${id}`);
    return response.data;
  },

  async createPoll(pollData) {
    const response = await api.post('/polls', pollData);
    return response.data;
  },

  async vote(pollId, optionId) {
    const response = await api.post(`/polls/${pollId}/vote?optionId=${optionId}`);
    return response.data;
  },

  async getPollResults(id) {
    const response = await api.get(`/polls/${id}/results`);
    return response.data;
  },

  async closePoll(id) {
    await api.put(`/polls/${id}/close`);
  }
}; 