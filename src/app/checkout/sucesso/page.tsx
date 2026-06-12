import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Pedido Confirmado!' };

export default function CheckoutSucesso() {
  return (
    <div style={{ maxWidth: '600px', margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
      <div style={{ fontSize: '72px', marginBottom: '24px' }}>🎉</div>
      <h1 style={{ fontSize: '32px', fontWeight: 300, color: '#1e2428', letterSpacing: '-0.64px', marginBottom: '16px' }}>
        Pedido Confirmado!
      </h1>
      <p style={{ fontSize: '16px', color: '#697277', lineHeight: '1.7', marginBottom: '32px' }}>
        Obrigado pela sua compra! Você receberá um e-mail de confirmação em breve.<br />
        Assim que o pagamento for aprovado, entraremos em contato pelo WhatsApp para confirmar o envio.
      </p>

      <div style={{ background: '#f0f3f4', border: '1px solid #e3e8ea', borderRadius: '12px', padding: '24px', marginBottom: '32px' }}>
        <div style={{ fontSize: '14px', color: '#697277', marginBottom: '8px' }}>Dúvidas sobre seu pedido?</div>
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
          💬 Falar no WhatsApp
        </a>
      </div>

      <Link href="/loja" style={{ color: '#0075e2', textDecoration: 'none', fontSize: '15px', fontWeight: 500 }}>
        ← Continuar comprando
      </Link>
    </div>
  );
}
