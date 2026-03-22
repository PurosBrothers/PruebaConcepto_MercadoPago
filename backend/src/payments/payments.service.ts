import { Injectable } from '@nestjs/common';
import { MercadoPagoConfig, Payment } from 'mercadopago';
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

  async createPayment(paymentData: {
    token: string;
    amount: number;
    description: string;
    paymentMethodId: string;
    email: string;
    docType: string;
    docNumber: string;
  }) {
    const payment = new Payment(this.client);

    const response = await payment.create({
      body: {
        transaction_amount: Number(paymentData.amount),
        token: paymentData.token,
        description: paymentData.description,
        installments: 1,
        payment_method_id: paymentData.paymentMethodId,
        payer: {
          email: paymentData.email,
          identification: {
            type: paymentData.docType,
            number: paymentData.docNumber,
          },
        },
      },
    });

    return response;
  }
}
