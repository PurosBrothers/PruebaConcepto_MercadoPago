export declare class PaymentsService {
    private client;
    constructor();
    createPayment(paymentData: {
        token: string;
        amount: number;
        description: string;
        paymentMethodId: string;
        email: string;
        docType: string;
        docNumber: string;
    }): Promise<import("mercadopago/dist/clients/payment/commonTypes").PaymentResponse>;
}
