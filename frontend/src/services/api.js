import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['x-auth-token'] = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const authService = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    getUser: () => api.get('/auth/user'),
};

export const plannerService = {
    getSubjects: () => api.get('/planner/subjects'),
    getPlans: () => api.get('/planner/plans'),
    createPlan: (planData) => api.post('/planner/plans', planData),
};

export const notesService = {
    getNotes: () => api.get('/notes'),
    addNote: (noteData) => api.post('/notes', noteData),
    updateNote: (id, noteData) => api.put(`/notes/${id}`, noteData),
    deleteNote: (id) => api.delete(`/notes/${id}`),
};

export const musicService = {
    getTracks: (mode) => api.get('/music/tracks', { params: { mode } }),
    getPreferences: () => api.get('/music/preferences'),
    updatePreferences: (prefs) => api.post('/music/preferences', prefs),
};

export const aiService = {
    getHelp: (topic) => api.post('/ai/help', { topic }),
    summarizeNote: (noteId) => api.post(`/ai/summarize/${noteId}`),
    getSuggestion: () => api.get('/ai/suggest'),
};

export const papersService = {
    getPapers: (filters) => api.get('/papers', { params: filters }),
    uploadPaper: (paperData) => api.post('/papers', paperData),
};

export const socialService = {
    getQuestions: () => api.get('/social/questions'),
    addQuestion: (data) => api.post('/social/questions', data),
    getAnswers: (qId) => api.get(`/social/questions/${qId}/answers`),
    addAnswer: (qId, data) => api.post(`/social/questions/${qId}/answers`, data),
    getLeaderboard: () => api.get('/social/leaderboard'),
};

export const flashcardService = {
    getFlashcards: () => api.get('/flashcards'),
    addFlashcard: (card) => api.post('/flashcards', card),
    updateReview: (id, quality) => api.put(`/flashcards/${id}/review`, { quality }),
};

export default api;
