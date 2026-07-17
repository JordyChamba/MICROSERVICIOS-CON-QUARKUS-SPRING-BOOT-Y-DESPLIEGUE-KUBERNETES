export interface Author {
  id: number
  name: string
}

export interface Book {
  isbn: string
  title: string
  price: number
  inventorySold: number | null
  inventorySupplied: number | null
  authors: Author[]
}

export interface Customer {
  id: number
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  createdAt: string
  version: number
}
