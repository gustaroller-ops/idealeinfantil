import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug, posts } from '@/data/posts';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function ArtigoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content.trim().split('\n').filter(l => l.trim());

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr min(680px, 100%) 1fr', gap: '0' }}>
        <div />
        <article>
          {/* Breadcrumb */}
          <div style={{ marginBottom: '24px', fontSize: '14px', color: '#697277', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <Link href="/" style={{ color: '#0075e2', textDecoration: 'none' }}>Home</Link>
            <span>›</span>
            <Link href="/blog" style={{ color: '#0075e2', textDecoration: 'none' }}>Blog</Link>
            <span>›</span>
            <span style={{ color: '#949ea2' }}>{post.category}</span>
          </div>

          {/* Header */}
          <div style={{ marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <span style={{ background: '#edf8ff', color: '#0075e2', fontSize: '12px', fontWeight: 600, padding: '3px 10px', borderRadius: '4px' }}>
                {post.category}
              </span>
              <span style={{ color: '#949ea2', fontSize: '13px' }}>{post.readTime} min de leitura</span>
              <span style={{ color: '#b8c1c4', fontSize: '13px' }}>
                {new Date(post.publishedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}
              </span>
            </div>
            <h1 style={{ fontSize: '36px', fontWeight: 300, color: '#1e2428', lineHeight: '1.2', letterSpacing: '-0.64px', marginBottom: '16px' }}>
              {post.title}
            </h1>
            <p style={{ fontSize: '18px', color: '#697277', lineHeight: '1.65', fontStyle: 'italic' }}>
              {post.excerpt}
            </p>
          </div>

          {/* AdSense top */}
          <div style={{
            background: '#f0f3f4',
            border: '1px dashed #d3dadd',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            marginBottom: '40px',
            color: '#949ea2',
            fontSize: '13px',
          }}>
            📢 Espaço publicitário — Google AdSense<br />
            <span style={{ fontSize: '11px' }}>Anúncio — idealeinfantil.shop</span>
            {/* Substituir pelo script do AdSense quando aprovado */}
          </div>

          {/* Hero image placeholder */}
          <div style={{
            background: '#f0f3f4',
            borderRadius: '12px',
            height: '280px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '64px',
            marginBottom: '40px',
          }}>
            {post.category === 'Fantasias' ? '🎭' : post.category === 'Tendências' ? '✨' : post.category === 'Dicas' ? '💡' : '👗'}
          </div>

          {/* Content */}
          <div style={{ fontSize: '16px', color: '#1e2428', lineHeight: '1.75' }}>
            {paragraphs.map((line, i) => {
              if (line.startsWith('## ')) {
                return (
                  <h2 key={i} style={{ fontSize: '22px', fontWeight: 600, color: '#1e2428', marginTop: '36px', marginBottom: '14px', letterSpacing: '-0.22px' }}>
                    {line.replace('## ', '')}
                  </h2>
                );
              }
              if (line.startsWith('**') && line.endsWith('**')) {
                return (
                  <p key={i} style={{ fontWeight: 600, marginBottom: '12px' }}>
                    {line.replace(/\*\*/g, '')}
                  </p>
                );
              }
              if (line.startsWith('- ')) {
                return (
                  <li key={i} style={{ marginBottom: '6px', paddingLeft: '4px', color: '#1e2428' }}>
                    {line.replace('- ', '')}
                  </li>
                );
              }
              if (line.startsWith('| ')) {
                return null; // skip table lines in simple renderer
              }
              return (
                <p key={i} style={{ marginBottom: '16px', color: '#1e2428' }}>
                  {line}
                </p>
              );
            })}
          </div>

          {/* AdSense mid */}
          <div style={{
            background: '#f0f3f4',
            border: '1px dashed #d3dadd',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            margin: '40px 0',
            color: '#949ea2',
            fontSize: '13px',
          }}>
            📢 Espaço publicitário — Google AdSense
            {/* Substituir pelo script do AdSense quando aprovado */}
          </div>

          {/* CTA produtos */}
          <div style={{
            background: 'linear-gradient(135deg, #0086ff 0%, #0075e2 100%)',
            borderRadius: '16px',
            padding: '32px',
            textAlign: 'center',
            marginTop: '48px',
          }}>
            <h3 style={{ fontSize: '22px', fontWeight: 300, color: '#fff', marginBottom: '12px' }}>
              Gostou do conteúdo?
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '15px', marginBottom: '24px' }}>
              Confira nossa loja e encontre o look perfeito para o seu filho!
            </p>
            <Link href="/loja" style={{
              background: '#fff',
              color: '#0075e2',
              padding: '12px 28px',
              borderRadius: '12px',
              fontWeight: 600,
              textDecoration: 'none',
              fontSize: '15px',
              display: 'inline-block',
            }}>
              Ver Loja →
            </Link>
          </div>

          {/* Back */}
          <div style={{ marginTop: '40px' }}>
            <Link href="/blog" style={{ color: '#0075e2', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
              ← Voltar para o Blog
            </Link>
          </div>
        </article>
        <div />
      </div>
    </div>
  );
}
