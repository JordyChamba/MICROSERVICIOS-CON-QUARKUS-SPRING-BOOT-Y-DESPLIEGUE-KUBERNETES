import axios from 'axios'

const api = axios.create({
  baseURL: '',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Error desconocido'
    console.error('API Error:', message)
    return Promise.reject(error)
  }
)

export const authorsApi = {
  getAll: () => api.get('/app-authors/authors'),
  getById: (id: number) => api.get(`/app-authors/authors/${id}`),
  create: (data: { name: string }) => api.post('/app-authors/authors', data),
  update: (id: number, data: { name: string }) => api.put(`/app-authors/authors/${id}`, data),
  delete: (id: number) => api.delete(`/app-authors/authors/${id}`),
}

export const booksApi = {
  getAll: () => api.get('/app-books/books'),
  getByIsbn: (isbn: string) => api.get(`/app-books/books/${isbn}`),
  create: (data: { isbn: string; title: string; price: number }) => api.post('/app-books/books', data),
  update: (isbn: string, data: { title: string; price: number }) => api.put(`/app-books/books/${isbn}`, data),
  delete: (isbn: string) => api.delete(`/app-books/books/${isbn}`),
}

export const customersApi = {
  getAll: () => api.get('/app-customers/customers'),
  getById: (id: number) => api.get(`/app-customers/customers/${id}`),
  create: (data: { firstName: string; lastName: string; email: string; phone: string; address: string }) =>
    api.post('/app-customers/customers', data),
  update: (id: number, data: { firstName: string; lastName: string; email: string; phone: string; address: string }) =>
    api.put(`/app-customers/customers/${id}`, data),
  delete: (id: number) => api.delete(`/app-customers/customers/${id}`),
}

export default api
