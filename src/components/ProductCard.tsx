'use client';

import Link from 'next/link';
import type { Product } from '@/data/products';

export default function ProductCard({ product }: { product: Product }) {
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <Link
      href={`/loja/${product.slug}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
    >
      <div
        style={{
          background: '#fff',
          border: '1px solid #e3e8ea',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
          transition: 'box-shadow 0.2s, transform 0.2s',
          cursor: 'pointer',
        }}
        onMouseEnter={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={e => {
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
        }}
      >
        {/* Image */}
        <div style={{ background: '#f0f3f4', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          <span style={{ fontSize: '48px' }}>👗</span>
          {discount && (
            <span style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              background: '#d30d31',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 600,
              padding: '2px 8px',
              borderRadius: '4px',
            }}>
              -{discount}%
            </span>
          )}
          {!product.inStock && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(255,255,255,0.7)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <span style={{ background: '#697277', color: '#fff', padding: '4px 12px', borderRadius: '4px', fontSize: '13px', fontWeight: 500 }}>
                Esgotado
              </span>
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: '12px 14px 14px' }}>
          <div style={{ fontSize: '11px', color: '#697277', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            {product.category.replace('-', ' ')}
          </div>
          <h3 style={{ fontSize: '14px', fontWeight: 500, color: '#1e2428', marginBottom: '8px', lineHeight: '1.35' }}>
            {product.name}
          </h3>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span style={{ fontSize: '17px', fontWeight: 600, color: '#1e2428', fontFeatureSettings: '"tnum"' }}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '13px', color: '#949ea2', textDecoration: 'line-through', fontFeatureSettings: '"tnum"' }}>
                R$ {product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
          <div style={{ marginTop: '4px', fontSize: '12px', color: '#08a022' }}>
            em até 3x sem juros
          </div>
        </div>
      </div>
    </Link>
  );
}
