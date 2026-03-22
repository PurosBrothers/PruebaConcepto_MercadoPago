export declare class PaymentsService {
    private client;
    constructor();
    createCheckoutPreference(preferenceData: {
        title?: string;
        unitPrice?: number;
        quantity?: number;
    }): Promise<{
        init_point: string;
    }>;
}
