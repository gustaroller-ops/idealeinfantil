'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, CATEGORIES, getProductsByCategory } from '@/data/products';

export default function LojaPage() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [search, setSearch] = useState('');

  const filtered = getProductsByCategory(activeCategory).filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
      {/* Page header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 300, color: '#1e2428', letterSpacing: '-0.64px', marginBottom: '8px' }}>
          Nossa Loja
        </h1>
        <p style={{ color: '#697277', fontSize: '15px' }}>
          {products.length} produtos disponíveis · Enviamos para todo o Brasil
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Buscar produtos..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid #b8c1c4',
            fontSize: '15px',
            color: '#1e2428',
            outline: 'none',
            fontFamily: 'inherit',
          }}
          onFocus={e => (e.currentTarget.style.borderColor = '#0075e2')}
          onBlur={e => (e.currentTarget.style.borderColor = '#b8c1c4')}
        />
      </div>

      {/* Category filters */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '32px' }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            style={{
              padding: '8px 18px',
              borderRadius: '9999px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              border: '1.5px solid',
              borderColor: activeCategory === cat.id ? '#0075e2' : '#e3e8ea',
              background: activeCategory === cat.id ? '#0075e2' : '#fff',
              color: activeCategory === cat.id ? '#fff' : '#697277',
              transition: 'all 0.15s',
              fontFamily: 'inherit',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Count */}
      <div style={{ marginBottom: '20px', fontSize: '14px', color: '#697277' }}>
        {filtered.length} {filtered.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '80px 24px', color: '#697277' }}>
          <div style={{ fontSize: '40px', marginBottom: '16px' }}>🔍</div>
          <p style={{ fontSize: '16px' }}>Nenhum produto encontrado.</p>
          <p style={{ fontSize: '14px', marginTop: '8px' }}>Tente outros termos ou categorias.</p>
        </div>
      )}
    </div>
  );
}
