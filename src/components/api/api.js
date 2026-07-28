// Create a reusable axios instance
// this prevents us repeaating the api url in every request
import axios from "axios";

// This prevents us repeating the api url in every request
const api = axios.create({
    baseURL:"https://kariukijean.alwaysdata.net/api/",
    headers:{
        "Content-Type" : "application/json"
    }
})

// Interceptor which runs before every request
// here we automatically attach the jwt access_token so protected endpoints can identify the logged in user
api.interceptors.request.use((config) =>{
    // extract the acces token
    const access_token = localStorage.getItem("access_token")
    if (access_token && !config.url.includes("core/auth/login/")) {
        config.headers.Authorization = `Bearer ${access_token}`
    }
    return config
})

export default api;