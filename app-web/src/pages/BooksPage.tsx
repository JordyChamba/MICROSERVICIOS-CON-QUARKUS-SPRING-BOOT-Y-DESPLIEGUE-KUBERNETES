import { useEffect, useState } from 'react'
import { useStore } from '../store/useStore'
import Spinner from '../components/Spinner'
import Toast from '../components/Toast'

export default function BooksPage() {
  const { books, loading, error, fetchBooks, createBook, updateBook, deleteBook, setError } = useStore()
  const [isbn, setIsbn] = useState('')
  const [title, setTitle] = useState('')
  const [price, setPrice] = useState('')
  const [editIsbn, setEditIsbn] = useState<string | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'success' } | null>(null)

  useEffect(() => {
    fetchBooks()
  }, [fetchBooks])

  useEffect(() => {
    if (error) {
      setToast({ message: error, type: 'error' })
      setError(null)
    }
  }, [error, setError])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isbn.trim() || !title.trim() || !price) return
    if (editIsbn !== null) {
      await updateBook(editIsbn, { title, price: parseFloat(price) })
      setToast({ message: 'Book updated', type: 'success' })
    } else {
      await createBook({ isbn, title, price: parseFloat(price) })
      setToast({ message: 'Book created', type: 'success' })
    }
    setIsbn('')
    setTitle('')
    setPrice('')
    setEditIsbn(null)
  }

  const handleEdit = (book: { isbn: string; title: string; price: number }) => {
    setEditIsbn(book.isbn)
    setIsbn(book.isbn)
    setTitle(book.title)
    setPrice(String(book.price))
  }

  const handleDelete = async (isbn: string) => {
    if (confirm('Are you sure you want to delete this book?')) {
      await deleteBook(isbn)
      setToast({ message: 'Book deleted', type: 'success' })
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Books</h1>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <form onSubmit={handleSubmit} className="mb-6 flex gap-3 flex-wrap">
        <input type="text" value={isbn} onChange={(e) => setIsbn(e.target.value)} placeholder="ISBN" className="border rounded px-3 py-2 flex-1 min-w-[150px]" disabled={editIsbn !== null} />
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="border rounded px-3 py-2 flex-1 min-w-[200px]" />
        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Price" className="border rounded px-3 py-2 w-32" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {editIsbn !== null ? 'Update' : 'Create'}
        </button>
        {editIsbn !== null && (
          <button type="button" onClick={() => { setEditIsbn(null); setIsbn(''); setTitle(''); setPrice('') }} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
            Cancel
          </button>
        )}
      </form>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ISBN</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Title</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Price</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Authors</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Sold</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Supplied</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {books.map((book) => (
                <tr key={book.isbn}>
                  <td className="px-6 py-4 text-sm">{book.isbn}</td>
                  <td className="px-6 py-4">{book.title}</td>
                  <td className="px-6 py-4">${book.price}</td>
                  <td className="px-6 py-4 text-sm">{book.authors?.map(a => a.name).join(', ')}</td>
                  <td className="px-6 py-4">{book.inventorySold ?? '-'}</td>
                  <td className="px-6 py-4">{book.inventorySupplied ?? '-'}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(book)} className="text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(book.isbn)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
