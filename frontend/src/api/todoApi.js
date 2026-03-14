import axios from 'axios';

// Add a request interceptor to attach the token to all API calls
axios.interceptors.request.use(
    (config) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// We define central API calls here
export const getTodos = async () => {
    const res = await axios.get('/api/todos');
    return res.data;
};

export const createTodo = async (todoData) => {
    const res = await axios.post('/api/todos', todoData);
    return res.data;
};

export const updateTodo = async (todoId, todoData) => {
    const res = await axios.put(`/api/todos/${todoId}`, todoData);
    return res.data;
};

export const deleteTodo = async (todoId) => {
    const res = await axios.delete(`/api/todos/${todoId}`);
    return res.data;
};