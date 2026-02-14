import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ProductCard from './components/ProductCard'
import UserCard from './components/UserCard'
import { shop1 as products } from './Data/products' // ดึงข้อมูลเครื่องประดับ

function App() {
  return (
    <div className="app-container">
      {/* ส่วนเมนูนำทาง (Navigation) */}
      <nav className="navbar">
        <Link to="/" className="nav-link">หน้าหลัก / เมนู</Link>
        <Link to="/team" className="nav-link">ทีมงานของเรา</Link>
      </nav>

      <header className="shop-header">
        <h1>✨ Ratklao Jewelry Selection ✨</h1>
        <p>"ความเลอค่าที่สวมใส่ได้ทุกวัน"</p>
      </header>

      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </div>
  )
}

function Home({ products }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const categories = ['All', 'Jewelry']

  return (
    <main>
      <div className="filter-section">
        <div className="category-buttons">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={selectedCategory === cat ? 'active' : ''}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </main>
  )
}

function Team() {
  return <div className="team-container"><h2>ผู้เชี่ยวชาญด้านอัญมณี</h2>{/* ใส่ UserCard ตรงนี้ */}</div>
}

export default App