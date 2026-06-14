import axios from 'axios'

// ✅ Never hardcoded — reads from .env
const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export const projectsAPI   = { getAll: ()     => API.get('/api/projects') }
export const experienceAPI = { getAll: ()     => API.get('/api/experience') }
export const contactAPI    = { send:   (data) => API.post('/api/contact', data) }
export const chatAPI       = { send:   (data) => API.post('/api/chat', data) }
export const resumeAPI     = { download: ()   => API.get('/api/resume/download', { responseType: 'blob' }) }
export const statsAPI      = {
  track:   () => API.post('/api/stats/views/track'),
  getViews:() => API.get('/api/stats/views'),
}

export default API
