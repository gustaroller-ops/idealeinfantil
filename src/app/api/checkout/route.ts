import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';

const client = new MercadoPagoConfig({
  accessToken: process.env.MP_ACCESS_TOKEN ?? '',
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { productId, productName, price, size, quantity = 1 } = body;

    if (!productId || !productName || !price) {
      return NextResponse.json({ error: 'Dados inválidos' }, { status: 400 });
    }

    const preference = new Preference(client);
    const response = await preference.create({
      body: {
        items: [
          {
            id: productId,
            title: `${productName} — Tamanho ${size}`,
            quantity,
            unit_price: price,
            currency_id: 'BRL',
          },
        ],
        back_urls: {
          success: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/sucesso`,
          failure: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/falha`,
          pending: `${process.env.NEXT_PUBLIC_BASE_URL}/checkout/sucesso`,
        },
        auto_return: 'approved',
        statement_descriptor: 'IDEALE INFANTIL',
        payment_methods: {
          installments: 3,
        },
      },
    });

    return NextResponse.json({ init_point: response.init_point });
  } catch (error) {
    console.error('MP Checkout error:', error);
    return NextResponse.json({ error: 'Erro ao criar preferência de pagamento' }, { status: 500 });
  }
}
