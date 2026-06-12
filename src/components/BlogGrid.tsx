'use client';

import Link from 'next/link';
import { posts } from '@/data/posts';

const categoryEmojis: Record<string, string> = {
  'Moda Infantil': '👗',
  'Fantasias': '🎭',
  'Tendências': '✨',
  'Dicas': '💡',
};

export default function BlogGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '28px' }}>
      {posts.map(post => (
        <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
          <article style={{
            background: '#fff',
            border: '1px solid #e3e8ea',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
            height: '100%',
            transition: 'box-shadow 0.2s, transform 0.2s',
          }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
          >
            <div style={{
              background: '#f0f3f4',
              height: '180px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '56px',
            }}>
              {categoryEmojis[post.category] ?? '📖'}
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{
                  background: '#edf8ff',
                  color: '#0075e2',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '3px 8px',
                  borderRadius: '4px',
                }}>
                  {post.category}
                </span>
                <span style={{ color: '#949ea2', fontSize: '12px' }}>
                  {post.readTime} min
                </span>
                <span style={{ color: '#b8c1c4', fontSize: '12px', marginLeft: 'auto' }}>
                  {new Date(post.publishedAt).toLocaleDateString('pt-BR')}
                </span>
              </div>
              <h2 style={{ fontSize: '17px', fontWeight: 600, color: '#1e2428', lineHeight: '1.4', marginBottom: '10px' }}>
                {post.title}
              </h2>
              <p style={{ fontSize: '14px', color: '#697277', lineHeight: '1.6' }}>
                {post.excerpt}
              </p>
              <div style={{ marginTop: '16px', color: '#0075e2', fontSize: '14px', fontWeight: 500 }}>
                Ler artigo →
              </div>
            </div>
          </article>
        </Link>
      ))}
    </div>
  );
}
