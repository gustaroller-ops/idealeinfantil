'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ background: '#1e2428', color: '#fff', marginTop: '80px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '48px 24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>

          {/* Brand */}
          <div>
            <div style={{ fontWeight: 700, fontSize: '20px', marginBottom: '12px' }}>
              <span style={{ color: '#0086ff' }}>i</span>
              <span style={{ color: '#f9c52e' }}>d</span>
              <span style={{ color: '#08a022' }}>e</span>
              <span style={{ color: '#eb2593' }}>a</span>
              <span style={{ color: '#ec7712' }}>l</span>
              <span style={{ color: '#670cb7' }}>e</span>
              <span style={{ color: '#fff' }}> infantil</span>
            </div>
            <p style={{ color: '#949ea2', fontSize: '14px', lineHeight: '1.6', maxWidth: '240px' }}>
              Moda Infantil & Juvenil, Fantasias e Acessórios. Enviamos para todo o Brasil.
            </p>
            <a
              href="https://wa.me/5527995142065?text=Oi!%20%F0%9F%91%A7%20Quero%20atendimento%20da%20Ideale%20Infantil%2C%20Juvenil%20e%20Fantasias.%20%F0%9F%8E%88"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-block',
                marginTop: '16px',
                background: '#25d366',
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              Falar no WhatsApp
            </a>
          </div>

          {/* Loja */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Loja</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <FooterLink href="/loja">Todos os Produtos</FooterLink>
              <FooterLink href="/loja?categoria=moda-infantil">Moda Infantil</FooterLink>
              <FooterLink href="/loja?categoria=moda-juvenil">Moda Juvenil</FooterLink>
              <FooterLink href="/loja?categoria=fantasias">Fantasias</FooterLink>
              <FooterLink href="/loja?categoria=acessorios">Acessórios</FooterLink>
            </div>
          </div>

          {/* Blog */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Blog</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <FooterLink href="/blog">Todos os Artigos</FooterLink>
              <FooterLink href="/blog">Moda Infantil</FooterLink>
              <FooterLink href="/blog">Tendências</FooterLink>
              <FooterLink href="/blog">Dicas</FooterLink>
            </div>
          </div>

          {/* Atendimento */}
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 600, color: '#fff', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Atendimento</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ color: '#949ea2', fontSize: '14px' }}>Seg-Sex: 8h às 18h</span>
              <span style={{ color: '#949ea2', fontSize: '14px' }}>Sáb: 8h às 13h</span>
              <a
                href="https://www.instagram.com/idealeinfantil/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#2fa0fd', fontSize: '14px', textDecoration: 'none' }}
              >
                @idealeinfantil
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop: '1px solid #343b3f', paddingTop: '24px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <span style={{ color: '#697277', fontSize: '13px' }}>
            © {new Date().getFullYear()} Ideale Infantil. Todos os direitos reservados.
          </span>
          <div style={{ display: 'flex', gap: '16px' }}>
            <Link href="/privacidade" style={{ color: '#697277', fontSize: '13px', textDecoration: 'none' }}>Política de Privacidade</Link>
            <Link href="/termos" style={{ color: '#697277', fontSize: '13px', textDecoration: 'none' }}>Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} style={{ color: '#949ea2', fontSize: '14px', textDecoration: 'none' }}
      onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
      onMouseLeave={e => (e.currentTarget.style.color = '#949ea2')}
    >
      {children}
    </Link>
  );
}
