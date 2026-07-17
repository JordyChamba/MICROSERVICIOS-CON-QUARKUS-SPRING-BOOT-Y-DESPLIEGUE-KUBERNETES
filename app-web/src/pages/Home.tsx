import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { useEffect } from 'react'

export default function Home() {
  const { authors, books, customers, fetchAuthors, fetchBooks, fetchCustomers } = useStore()

  useEffect(() => {
    fetchAuthors()
    fetchBooks()
    fetchCustomers()
  }, [fetchAuthors, fetchBooks, fetchCustomers])

  const cards = [
    { title: 'Authors', count: authors.length, link: '/authors', color: 'bg-blue-500' },
    { title: 'Books', count: books.length, link: '/books', color: 'bg-green-500' },
    { title: 'Customers', count: customers.length, link: '/customers', color: 'bg-purple-500' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Link
            key={card.title}
            to={card.link}
            className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
          >
            <div className={`inline-block px-3 py-1 rounded text-white text-sm mb-3 ${card.color}`}>
              {card.title}
            </div>
            <p className="text-4xl font-bold text-gray-800">{card.count}</p>
            <p className="text-gray-500 mt-2">View all {card.title.toLowerCase()}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
