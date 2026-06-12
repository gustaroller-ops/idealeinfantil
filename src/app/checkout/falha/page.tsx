import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Erro no Pagamento' };

export default function CheckoutFalha() {
  return (
    <div style={{ maxWidth: '600px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '72px', marginBottom: '24px' }}>😕</div>
      <h1 style={{ fontSize: '32px', fontWeight: 300, color: '#1e2428', letterSpacing: '-0.64px', marginBottom: '16px' }}>
        Pagamento não aprovado
      </h1>
      <p style={{ fontSize: '16px', color: '#697277', lineHeight: '1.7', marginBottom: '32px' }}>
        Houve um problema com seu pagamento. Não se preocupe — nenhum valor foi cobrado.<br />
        Você pode tentar novamente ou entrar em contato pelo WhatsApp.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', marginBottom: '32px' }}>
        <Link href="/loja" style={{
          display: 'inline-block',
          background: '#0075e2',
          color: '#fff',
          padding: '12px 32px',
          borderRadius: '12px',
          fontSize: '15px',
          fontWeight: 600,
          textDecoration: 'none',
        }}>
          Tentar novamente
        </Link>
        <a
          href="https://wa.me/5527995142065?text=Oi!%20%F0%9F%91%A7%20Quero%20atendimento%20da%20Ideale%20Infantil%2C%20Juvenil%20e%20Fantasias.%20%F0%9F%8E%88"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            background: '#25d366',
            color: '#fff',
            padding: '10px 24px',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: 500,
            textDecoration: 'none',
          }}
        >
          💬 Comprar pelo WhatsApp
        </a>
      </div>
    </div>
  );
}
