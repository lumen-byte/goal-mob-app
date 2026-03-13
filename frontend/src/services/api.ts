import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getGoals = () => api.get('/goals');
export const createGoal = (data: { title: string; description: string }) => api.post('/goals', data);
export const updateGoal = (id: string, data: { title: string; description: string }) => api.put(`/goals/${id}`, data);
export const markGoalAsCompleted = (id: string) => api.patch(`/goals/${id}/complete`);
export const deleteGoal = (id: string) => api.delete(`/goals/${id}`);

export default api;
