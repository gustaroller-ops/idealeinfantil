'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/data/products';
import { use } from 'react';

export default function ProdutoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) notFound();

  return <ProdutoContent product={product} />;
}

function ProdutoContent({ product }: { product: ReturnType<typeof getProductBySlug> & object }) {
  const [selectedSize, setSelectedSize] = useState('');
  const [loading, setLoading] = useState(false);

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  async function handleBuy() {
    if (!selectedSize) {
      alert('Selecione um tamanho antes de comprar.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          productName: product.name,
          price: product.price,
          size: selectedSize,
          quantity: 1,
        }),
      });
      const data = await res.json();
      if (data.init_point) {
        window.location.href = data.init_point;
      } else {
        alert('Erro ao iniciar o pagamento. Tente pelo WhatsApp.');
      }
    } catch {
      alert('Erro ao processar. Tente pelo WhatsApp.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
      {/* Breadcrumb */}
      <div style={{ marginBottom: '24px', fontSize: '14px', color: '#697277', display: 'flex', gap: '6px', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#0075e2', textDecoration: 'none' }}>Home</Link>
        <span>›</span>
        <Link href="/loja" style={{ color: '#0075e2', textDecoration: 'none' }}>Loja</Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'start' }}>
        {/* Image */}
        <div style={{ background: '#f0f3f4', borderRadius: '16px', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '80px', position: 'relative' }}>
          <span>👗</span>
          {discount && (
            <span style={{
              position: 'absolute',
              top: '16px',
              left: '16px',
              background: '#d30d31',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 600,
              padding: '4px 12px',
              borderRadius: '4px',
            }}>
              -{discount}% OFF
            </span>
          )}
        </div>

        {/* Details */}
        <div>
          <div style={{ fontSize: '12px', color: '#697277', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
            {product.category.replace(/-/g, ' ')}
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 300, color: '#1e2428', letterSpacing: '-0.32px', marginBottom: '20px', lineHeight: '1.3' }}>
            {product.name}
          </h1>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '4px' }}>
            <span style={{ fontSize: '32px', fontWeight: 700, color: '#1e2428', fontFeatureSettings: '"tnum"' }}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '18px', color: '#949ea2', textDecoration: 'line-through', fontFeatureSettings: '"tnum"' }}>
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
          <div style={{ color: '#08a022', fontSize: '14px', marginBottom: '28px' }}>
            em até 3x sem juros
          </div>

          {/* Sizes */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '14px', fontWeight: 500, color: '#1e2428', marginBottom: '10px' }}>
              Tamanho {selectedSize && <span style={{ color: '#0075e2' }}>— {selectedSize}</span>}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1.5px solid',
                    borderColor: selectedSize === size ? '#0075e2' : '#e3e8ea',
                    background: selectedSize === size ? '#edf8ff' : '#fff',
                    color: selectedSize === size ? '#0075e2' : '#1e2428',
                    fontSize: '14px',
                    fontWeight: selectedSize === size ? 600 : 400,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    transition: 'all 0.15s',
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
            <button
              onClick={handleBuy}
              disabled={loading || !product.inStock}
              style={{
                background: product.inStock ? '#0075e2' : '#b8c1c4',
                color: '#fff',
                padding: '14px 24px',
                borderRadius: '12px',
                fontSize: '16px',
                fontWeight: 600,
                border: 'none',
                cursor: product.inStock ? 'pointer' : 'not-allowed',
                width: '100%',
                fontFamily: 'inherit',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => { if (product.inStock) (e.currentTarget as HTMLButtonElement).style.background = '#006acc'; }}
              onMouseLeave={e => { if (product.inStock) (e.currentTarget as HTMLButtonElement).style.background = '#0075e2'; }}
            >
              {loading ? 'Aguarde...' : !product.inStock ? 'Produto Esgotado' : '🛒 Comprar Agora'}
            </button>

            <a
              href={`https://wa.me/5527995142065?text=Olá! Tenho interesse no produto: ${product.name} (Tamanho: ${selectedSize || 'a definir'}) - R$ ${product.price.toFixed(2).replace('.', ',')}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                background: '#fff',
                color: '#25d366',
                border: '1.5px solid #25d366',
                padding: '12px 24px',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 500,
                textDecoration: 'none',
                textAlign: 'center',
              }}
            >
              💬 Perguntar no WhatsApp
            </a>
          </div>

          {/* Description */}
          <div style={{ borderTop: '1px solid #e3e8ea', paddingTop: '24px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#1e2428', marginBottom: '10px' }}>Descrição</h3>
            <p style={{ fontSize: '15px', color: '#697277', lineHeight: '1.7' }}>
              {product.description}
            </p>
          </div>

          {/* Tags */}
          <div style={{ marginTop: '20px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {product.tags.map(tag => (
              <span key={tag} style={{
                background: '#f0f3f4',
                color: '#697277',
                fontSize: '12px',
                padding: '3px 10px',
                borderRadius: '4px',
                border: '1px solid #e3e8ea',
              }}>
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
