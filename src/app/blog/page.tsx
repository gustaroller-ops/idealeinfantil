import BlogGrid from '@/components/BlogGrid';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog — Dicas de Moda Infantil e Tendências',
  description: 'Artigos sobre moda infantil, tendências, fantasias e dicas para vestir bem os seus filhos sem gastar muito.',
};

export default function BlogPage() {
  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 300, color: '#1e2428', letterSpacing: '-0.64px', marginBottom: '8px' }}>
          Blog da Ideale
        </h1>
        <p style={{ color: '#697277', fontSize: '15px' }}>
          Dicas, tendências e inspirações para vestir bem os seus filhos
        </p>
      </div>
      <BlogGrid />
    </div>
  );
}
