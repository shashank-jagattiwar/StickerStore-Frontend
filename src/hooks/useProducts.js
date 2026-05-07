import { useState, useEffect } from 'react'
import { fetchAllProducts } from '../services/api'

export function useProducts() {
  const [products, setProducts] = useState([])   // plain Product[]
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError(null)

    fetchAllProducts()
      .then(arr  => { if (alive) setProducts(arr) })
      .catch(err => { if (alive) setError(err.message) })
      .finally(()=> { if (alive) setLoading(false) })

    return () => { alive = false }
  }, [])

  return { products, loading, error }
}
