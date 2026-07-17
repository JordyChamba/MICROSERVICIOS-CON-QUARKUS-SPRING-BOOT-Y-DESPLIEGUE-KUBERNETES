import { create } from 'zustand'
import type { Author, Book, Customer } from '../types'
import { authorsApi, booksApi, customersApi } from '../services/api'

interface AppState {
  authors: Author[]
  books: Book[]
  customers: Customer[]
  loading: boolean
  error: string | null

  fetchAuthors: () => Promise<void>
  createAuthor: (data: { name: string }) => Promise<void>
  updateAuthor: (id: number, data: { name: string }) => Promise<void>
  deleteAuthor: (id: number) => Promise<void>

  fetchBooks: () => Promise<void>
  createBook: (data: { isbn: string; title: string; price: number }) => Promise<void>
  updateBook: (isbn: string, data: { title: string; price: number }) => Promise<void>
  deleteBook: (isbn: string) => Promise<void>

  fetchCustomers: () => Promise<void>
  createCustomer: (data: { firstName: string; lastName: string; email: string; phone: string; address: string }) => Promise<void>
  updateCustomer: (id: number, data: { firstName: string; lastName: string; email: string; phone: string; address: string }) => Promise<void>
  deleteCustomer: (id: number) => Promise<void>

  setError: (error: string | null) => void
}

export const useStore = create<AppState>((set) => ({
  authors: [],
  books: [],
  customers: [],
  loading: false,
  error: null,

  setError: (error) => set({ error }),

  fetchAuthors: async () => {
    set({ loading: true, error: null })
    try {
      const res = await authorsApi.getAll()
      set({ authors: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error fetching authors'
      set({ error: msg, loading: false })
    }
  },

  createAuthor: async (data) => {
    set({ loading: true, error: null })
    try {
      await authorsApi.create(data)
      const res = await authorsApi.getAll()
      set({ authors: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error creating author'
      set({ error: msg, loading: false })
    }
  },

  updateAuthor: async (id, data) => {
    set({ loading: true, error: null })
    try {
      await authorsApi.update(id, data)
      const res = await authorsApi.getAll()
      set({ authors: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error updating author'
      set({ error: msg, loading: false })
    }
  },

  deleteAuthor: async (id) => {
    set({ loading: true, error: null })
    try {
      await authorsApi.delete(id)
      const res = await authorsApi.getAll()
      set({ authors: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error deleting author'
      set({ error: msg, loading: false })
    }
  },

  fetchBooks: async () => {
    set({ loading: true, error: null })
    try {
      const res = await booksApi.getAll()
      set({ books: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error fetching books'
      set({ error: msg, loading: false })
    }
  },

  createBook: async (data) => {
    set({ loading: true, error: null })
    try {
      await booksApi.create(data)
      const res = await booksApi.getAll()
      set({ books: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error creating book'
      set({ error: msg, loading: false })
    }
  },

  updateBook: async (isbn, data) => {
    set({ loading: true, error: null })
    try {
      await booksApi.update(isbn, data)
      const res = await booksApi.getAll()
      set({ books: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error updating book'
      set({ error: msg, loading: false })
    }
  },

  deleteBook: async (isbn) => {
    set({ loading: true, error: null })
    try {
      await booksApi.delete(isbn)
      const res = await booksApi.getAll()
      set({ books: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error deleting book'
      set({ error: msg, loading: false })
    }
  },

  fetchCustomers: async () => {
    set({ loading: true, error: null })
    try {
      const res = await customersApi.getAll()
      set({ customers: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error fetching customers'
      set({ error: msg, loading: false })
    }
  },

  createCustomer: async (data) => {
    set({ loading: true, error: null })
    try {
      await customersApi.create(data)
      const res = await customersApi.getAll()
      set({ customers: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error creating customer'
      set({ error: msg, loading: false })
    }
  },

  updateCustomer: async (id, data) => {
    set({ loading: true, error: null })
    try {
      await customersApi.update(id, data)
      const res = await customersApi.getAll()
      set({ customers: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error updating customer'
      set({ error: msg, loading: false })
    }
  },

  deleteCustomer: async (id) => {
    set({ loading: true, error: null })
    try {
      await customersApi.delete(id)
      const res = await customersApi.getAll()
      set({ customers: res.data, loading: false })
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Error deleting customer'
      set({ error: msg, loading: false })
    }
  },
}))
