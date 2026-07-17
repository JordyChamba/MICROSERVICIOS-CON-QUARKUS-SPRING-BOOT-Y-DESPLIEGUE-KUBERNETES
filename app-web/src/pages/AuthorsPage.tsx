import { useEffect, useState } from 'react'
import { useStore } from '../store/useStore'
import Spinner from '../components/Spinner'
import Toast from '../components/Toast'

export default function AuthorsPage() {
  const { authors, loading, error, fetchAuthors, createAuthor, updateAuthor, deleteAuthor, setError } = useStore()
  const [name, setName] = useState('')
  const [editId, setEditId] = useState<number | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'success' } | null>(null)

  useEffect(() => {
    fetchAuthors()
  }, [fetchAuthors])

  useEffect(() => {
    if (error) {
      setToast({ message: error, type: 'error' })
      setError(null)
    }
  }, [error, setError])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    if (editId !== null) {
      await updateAuthor(editId, { name })
      setToast({ message: 'Author updated', type: 'success' })
    } else {
      await createAuthor({ name })
      setToast({ message: 'Author created', type: 'success' })
    }
    setName('')
    setEditId(null)
  }

  const handleEdit = (id: number, currentName: string) => {
    setEditId(id)
    setName(currentName)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this author?')) {
      await deleteAuthor(id)
      setToast({ message: 'Author deleted', type: 'success' })
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Authors</h1>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <form onSubmit={handleSubmit} className="mb-6 flex gap-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Author name"
          className="border rounded px-3 py-2 flex-1"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {editId !== null ? 'Update' : 'Create'}
        </button>
        {editId !== null && (
          <button type="button" onClick={() => { setEditId(null); setName('') }} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
            Cancel
          </button>
        )}
      </form>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Name</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {authors.map((author) => (
                <tr key={author.id}>
                  <td className="px-6 py-4">{author.id}</td>
                  <td className="px-6 py-4">{author.name}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(author.id, author.name)} className="text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(author.id)} className="text-red-600 hover:underline">Delete</button>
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
