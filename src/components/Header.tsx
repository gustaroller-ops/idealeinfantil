'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={{ background: '#fff', borderBottom: '1px solid #e3e8ea', height: '64px', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>

        {/* Logo */}
        <Link href="/" style={{ textDecoration: 'none', flexShrink: 0 }}>
          <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '22px', letterSpacing: '-0.5px' }}>
            <span style={{ color: '#0086ff' }}>i</span>
            <span style={{ color: '#f9c52e' }}>d</span>
            <span style={{ color: '#08a022' }}>e</span>
            <span style={{ color: '#eb2593' }}>a</span>
            <span style={{ color: '#ec7712' }}>l</span>
            <span style={{ color: '#670cb7' }}>e</span>
            <span style={{ color: '#1e2428' }}> infantil</span>
          </span>
        </Link>

        {/* Nav desktop */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
          <NavLink href="/loja">Loja</NavLink>
          <NavLink href="/loja?categoria=moda-infantil">Moda Infantil</NavLink>
          <NavLink href="/loja?categoria=fantasias">Fantasias</NavLink>
          <NavLink href="/loja?categoria=acessorios">Acessórios</NavLink>
          <NavLink href="/blog">Blog</NavLink>
        </nav>

        {/* CTA + menu mobile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a
            href="https://wa.me/5527995142065?text=Oi!%20%F0%9F%91%A7%20Quero%20atendimento%20da%20Ideale%20Infantil%2C%20Juvenil%20e%20Fantasias.%20%F0%9F%8E%88"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#25d366',
              color: '#fff',
              padding: '8px 16px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            WhatsApp
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'none' }}
            className="mobile-menu-btn"
            aria-label="Menu"
          >
            <div style={{ width: '24px', height: '2px', background: '#1e2428', margin: '5px 0' }} />
            <div style={{ width: '24px', height: '2px', background: '#1e2428', margin: '5px 0' }} />
            <div style={{ width: '24px', height: '2px', background: '#1e2428', margin: '5px 0' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div style={{ background: '#fff', borderTop: '1px solid #e3e8ea', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }} className="mobile-menu">
          <MobileNavLink href="/loja" onClick={() => setMenuOpen(false)}>Loja</MobileNavLink>
          <MobileNavLink href="/loja?categoria=moda-infantil" onClick={() => setMenuOpen(false)}>Moda Infantil</MobileNavLink>
          <MobileNavLink href="/loja?categoria=fantasias" onClick={() => setMenuOpen(false)}>Fantasias</MobileNavLink>
          <MobileNavLink href="/loja?categoria=acessorios" onClick={() => setMenuOpen(false)}>Acessórios</MobileNavLink>
          <MobileNavLink href="/blog" onClick={() => setMenuOpen(false)}>Blog</MobileNavLink>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      style={{
        color: '#1e2428',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: 500,
        padding: '6px 12px',
        borderRadius: '8px',
        transition: 'background 0.15s',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = '#f0f3f4')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      {children}
    </Link>
  );
}

function MobileNavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      style={{
        color: '#1e2428',
        textDecoration: 'none',
        fontSize: '15px',
        fontWeight: 500,
        padding: '10px 8px',
        borderBottom: '1px solid #f0f3f4',
        display: 'block',
      }}
    >
      {children}
    </Link>
  );
}
