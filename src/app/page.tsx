'use client';

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/data/products';
import { getFeaturedPosts } from '@/data/posts';

export default function Home() {
  const featuredProducts = getFeaturedProducts();
  const featuredPosts = getFeaturedPosts().slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0086ff 0%, #0075e2 60%, #2fa0fd 100%)',
        padding: '64px 24px',
        color: '#fff',
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '40px' }}>
          <div style={{ maxWidth: '560px' }}>
            <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '9999px', fontSize: '13px', fontWeight: 500, marginBottom: '20px' }}>
              ✨ Enviamos para todo o Brasil
            </div>
            <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 300, lineHeight: '1.15', letterSpacing: '-0.96px', marginBottom: '20px' }}>
              Moda Infantil &amp; Fantasias <br />
              <strong style={{ fontWeight: 700 }}>para todos os momentos</strong>
            </h1>
            <p style={{ fontSize: '18px', lineHeight: '1.6', opacity: 0.9, marginBottom: '32px', fontWeight: 300 }}>
              Roupas do tamanho P ao 16 anos. Fantasias incríveis para festas e eventos.
              Acessórios que completam o visual dos pequenos.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="/loja" style={{
                background: '#fff',
                color: '#0075e2',
                padding: '12px 24px',
                borderRadius: '12px',
                fontWeight: 600,
                textDecoration: 'none',
                fontSize: '16px',
              }}>
                Ver Loja Completa
              </Link>
              <a
                href="https://wa.me/5527995142065?text=Oi!%20%F0%9F%91%A7%20Quero%20atendimento%20da%20Ideale%20Infantil%2C%20Juvenil%20e%20Fantasias.%20%F0%9F%8E%88"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  color: '#fff',
                  border: '1.5px solid rgba(255,255,255,0.5)',
                  padding: '12px 24px',
                  borderRadius: '12px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  fontSize: '16px',
                }}
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Hero visual */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {[
              { emoji: '👗', label: 'Moda Infantil', color: '#eb2593' },
              { emoji: '🦸', label: 'Fantasias', color: '#f9c52e' },
              { emoji: '👒', label: 'Acessórios', color: '#08a022' },
            ].map(item => (
              <div key={item.label} style={{
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: '16px',
                padding: '24px',
                textAlign: 'center',
                width: '120px',
              }}>
                <div style={{ fontSize: '40px', marginBottom: '8px' }}>{item.emoji}</div>
                <div style={{ fontSize: '13px', fontWeight: 500, opacity: 0.9 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section style={{ background: '#f0f3f4', padding: '24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {[
            { icon: '🚚', title: 'Frete para todo Brasil', desc: 'Enviamos via Correios e transportadoras' },
            { icon: '💳', title: 'Parcelamento', desc: 'Em até 3x sem juros no cartão' },
            { icon: '🔄', title: 'Troca Fácil', desc: 'Trocas em até 30 dias' },
            { icon: '✅', title: 'Qualidade garantida', desc: 'Produtos selecionados com cuidado' },
          ].map(item => (
            <div key={item.title} style={{ display: 'flex', alignItems: 'center', gap: '12px', background: '#fff', padding: '16px', borderRadius: '12px', border: '1px solid #e3e8ea' }}>
              <span style={{ fontSize: '24px', flexShrink: 0 }}>{item.icon}</span>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#1e2428' }}>{item.title}</div>
                <div style={{ fontSize: '12px', color: '#697277', marginTop: '2px' }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Produtos em destaque */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.32px', color: '#1e2428', marginBottom: '4px' }}>
              Produtos em Destaque
            </h2>
            <p style={{ color: '#697277', fontSize: '15px' }}>Os mais procurados da nossa loja</p>
          </div>
          <Link href="/loja" style={{
            background: 'transparent',
            color: '#0075e2',
            border: '1px solid #e3e8ea',
            padding: '8px 18px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 500,
            textDecoration: 'none',
          }}>
            Ver todos →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner categorias */}
      <section style={{ background: '#f0f3f4', padding: '48px 24px' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.32px', color: '#1e2428', marginBottom: '24px', textAlign: 'center' }}>
            Compre por Categoria
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            {[
              { href: '/loja?categoria=moda-infantil', emoji: '👚', label: 'Moda Infantil', desc: 'P ao 10 anos', color: '#0086ff' },
              { href: '/loja?categoria=moda-juvenil', emoji: '👕', label: 'Moda Juvenil', desc: '10 ao 16 anos', color: '#670cb7' },
              { href: '/loja?categoria=fantasias', emoji: '🎭', label: 'Fantasias', desc: 'Festas e eventos', color: '#eb2593' },
              { href: '/loja?categoria=acessorios', emoji: '🎒', label: 'Acessórios', desc: 'Mochilas e mais', color: '#ec7712' },
            ].map(cat => (
              <Link key={cat.href} href={cat.href} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: '#fff',
                  border: '1px solid #e3e8ea',
                  borderRadius: '16px',
                  padding: '28px 20px',
                  textAlign: 'center',
                  transition: 'box-shadow 0.2s, transform 0.2s',
                  cursor: 'pointer',
                }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                    (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ fontSize: '40px', marginBottom: '12px' }}>{cat.emoji}</div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: cat.color, marginBottom: '4px' }}>{cat.label}</div>
                  <div style={{ fontSize: '13px', color: '#697277' }}>{cat.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.32px', color: '#1e2428', marginBottom: '4px' }}>
              Dicas e Tendências
            </h2>
            <p style={{ color: '#697277', fontSize: '15px' }}>Conteúdo gratuito sobre moda infantil</p>
          </div>
          <Link href="/blog" style={{
            background: 'transparent',
            color: '#0075e2',
            border: '1px solid #e3e8ea',
            padding: '8px 18px',
            borderRadius: '8px',
            fontSize: '14px',
            fontWeight: 500,
            textDecoration: 'none',
          }}>
            Ver todos →
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
          {featuredPosts.map(post => (
            <Link key={post.id} href={`/blog/${post.slug}`} style={{ textDecoration: 'none' }}>
              <article style={{
                background: '#fff',
                border: '1px solid #e3e8ea',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                height: '100%',
                transition: 'box-shadow 0.2s',
              }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'}
              >
                <div style={{ background: '#f0f3f4', height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '48px' }}>
                  {post.category === 'Fantasias' ? '🎭' : post.category === 'Tendências' ? '✨' : '👗'}
                </div>
                <div style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <span style={{ background: '#f0f3f4', color: '#697277', fontSize: '11px', padding: '2px 8px', borderRadius: '4px', fontWeight: 500 }}>
                      {post.category}
                    </span>
                    <span style={{ color: '#949ea2', fontSize: '12px' }}>{post.readTime} min de leitura</span>
                  </div>
                  <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#1e2428', lineHeight: '1.4', marginBottom: '8px' }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#697277', lineHeight: '1.55' }}>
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
      </section>

      {/* CTA final WhatsApp */}
      <section style={{ background: '#1e2428', padding: '64px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '32px', fontWeight: 300, color: '#fff', marginBottom: '16px', letterSpacing: '-0.64px' }}>
            Dúvidas? Fale conosco!
          </h2>
          <p style={{ color: '#949ea2', fontSize: '16px', marginBottom: '32px', lineHeight: '1.6' }}>
            Nossa equipe está pronta para ajudar você a encontrar o look perfeito para o seu filho.
            Entre em contato pelo WhatsApp!
          </p>
          <a
            href="https://wa.me/5527995142065?text=Oi!%20%F0%9F%91%A7%20Quero%20atendimento%20da%20Ideale%20Infantil%2C%20Juvenil%20e%20Fantasias.%20%F0%9F%8E%88"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              background: '#25d366',
              color: '#fff',
              padding: '14px 32px',
              borderRadius: '12px',
              fontSize: '16px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            💬 Falar no WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
