import axios from "axios";

const ApiInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    params: {
        key: import.meta.env.VITE_API_KEY
    }
})


export default ApiInstance