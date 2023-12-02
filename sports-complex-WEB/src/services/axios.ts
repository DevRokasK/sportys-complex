import axios from 'axios';

const SERVER_URL = "https://localhost:8088/api/";

const backendAxios = axios.create({
    baseURL: SERVER_URL,
    headers: {
        "Content-Type": "application/json;charset=utf-8"
    },
    withCredentials: true
});

export { backendAxios };
export default backendAxios;
