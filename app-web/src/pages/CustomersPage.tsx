import { useEffect, useState } from 'react'
import { useStore } from '../store/useStore'
import Spinner from '../components/Spinner'
import Toast from '../components/Toast'

export default function CustomersPage() {
  const { customers, loading, error, fetchCustomers, createCustomer, updateCustomer, deleteCustomer, setError } = useStore()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [editId, setEditId] = useState<number | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'error' | 'success' } | null>(null)

  useEffect(() => {
    fetchCustomers()
  }, [fetchCustomers])

  useEffect(() => {
    if (error) {
      setToast({ message: error, type: 'error' })
      setError(null)
    }
  }, [error, setError])

  const resetForm = () => {
    setFirstName('')
    setLastName('')
    setEmail('')
    setPhone('')
    setAddress('')
    setEditId(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName.trim() || !lastName.trim() || !email.trim()) return
    const data = { firstName, lastName, email, phone, address }
    if (editId !== null) {
      await updateCustomer(editId, data)
      setToast({ message: 'Customer updated', type: 'success' })
    } else {
      await createCustomer(data)
      setToast({ message: 'Customer created', type: 'success' })
    }
    resetForm()
  }

  const handleEdit = (customer: { id: number; firstName: string; lastName: string; email: string; phone: string; address: string }) => {
    setEditId(customer.id)
    setFirstName(customer.firstName)
    setLastName(customer.lastName)
    setEmail(customer.email)
    setPhone(customer.phone)
    setAddress(customer.address)
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      await deleteCustomer(id)
      setToast({ message: 'Customer deleted', type: 'success' })
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Customers</h1>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-3">
        <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First Name" className="border rounded px-3 py-2" required />
        <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last Name" className="border rounded px-3 py-2" required />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="border rounded px-3 py-2" required />
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" className="border rounded px-3 py-2" />
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="border rounded px-3 py-2" />
        <div className="flex gap-2">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            {editId !== null ? 'Update' : 'Create'}
          </button>
          {editId !== null && (
            <button type="button" onClick={resetForm} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? <Spinner /> : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">ID</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">First Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Last Name</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Email</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Phone</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-500">Address</th>
                <th className="px-6 py-3 text-right text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td className="px-6 py-4">{customer.id}</td>
                  <td className="px-6 py-4">{customer.firstName}</td>
                  <td className="px-6 py-4">{customer.lastName}</td>
                  <td className="px-6 py-4">{customer.email}</td>
                  <td className="px-6 py-4">{customer.phone}</td>
                  <td className="px-6 py-4">{customer.address}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => handleEdit(customer)} className="text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => handleDelete(customer.id)} className="text-red-600 hover:underline">Delete</button>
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
