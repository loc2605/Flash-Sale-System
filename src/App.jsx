import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import ProductCard from './components/ProductCard'

function App() {
  const [products, setProducts] = useState([])
  const userId = "user_1"

  const loadProducts = async () => {
    try {
      const response = await fetch('http://localhost:8081/products')
      if (!response.ok) throw new Error('Failed to fetch')
      const data = await response.json()
      setProducts(data)
    } catch (error) {
      console.error('Error loading products:', error)
      alert('Could not load products. Please check PU1 server.');
    }
  }

  const addToCart = async (productId) => {
    try {
      const response = await fetch('http://localhost:8082/cart/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: userId,
          productId: productId,
          qty: 1
        }),
      })

      if (response.ok) {
        alert('Added to cart')
      } else {
        alert('Error adding to cart')
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Connection error to PU2')
    }
  }

  const checkout = async () => {
    try {
      const response = await fetch('http://localhost:8083/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: userId
        }),
      })

      if (response.ok) {
        alert('Order successful')
        loadProducts()
      } else {
        alert('Out of stock!')
      }
    } catch (error) {
      console.error('Error during checkout:', error)
      alert('Connection error to PU3')
    }
  }

  return (
    <div>
      <Header
        userId={userId}
        onLoadProducts={loadProducts}
        onCheckout={checkout}
      />

      <main className="container">
        <div className="flash-sale-bar">
          <div className="flash-sale-title">
            <h2>Flash Sale</h2>
            <div className="countdown">
              <span className="time-box">02</span>
              <span>:</span>
              <span className="time-box">45</span>
              <span>:</span>
              <span className="time-box">12</span>
            </div>
          </div>
        </div>

        {products.length > 0 ? (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>No Flash Sale products available at the moment.</p>
            <button className="btn btn-primary" onClick={loadProducts}>
              Load Product List
            </button>
          </div>
        )}
      </main>

      <footer style={{ marginTop: '50px', padding: '30px 0', borderTop: '4px solid #ee4d2d', background: '#fff' }}>
        <div className="container" style={{ textAlign: 'center', color: '#757575', fontSize: '0.875rem' }}>
          © 2026 Flash Sale System. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default App
