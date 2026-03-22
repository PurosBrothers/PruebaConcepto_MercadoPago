import { Injectable } from '@nestjs/common';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import * as dotenv from 'dotenv';

dotenv.config();

@Injectable()
export class PaymentsService {
  private client: MercadoPagoConfig;

  constructor() {
    this.client = new MercadoPagoConfig({
      accessToken: process.env.MP_ACCESS_TOKEN,
    });
  }

  async createCheckoutPreference(preferenceData: {
    title?: string;
    unitPrice?: number;
    quantity?: number;
  }) {
    const preference = new Preference(this.client);

    const preferenceBody: any = {
      items: [
        {
          id: 'item-' + Date.now(),
          title: preferenceData.title || 'Producto de prueba',
          unit_price: Number(preferenceData.unitPrice) || 100,
          quantity: Number(preferenceData.quantity) || 1,
        },
      ],
      back_urls: {
        success: 'http://localhost:3000/payments/success',
        failure: 'http://localhost:3000/payments/failure',
        pending: 'http://localhost:3000/payments/pending',
      },
    };

    const response = await preference.create({ body: preferenceBody });
    return { init_point: response.init_point };
  }
}
