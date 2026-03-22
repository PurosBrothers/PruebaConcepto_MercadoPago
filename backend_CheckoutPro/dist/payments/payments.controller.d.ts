import { PaymentsService } from './payments.service';
import { CreatePreferenceDto } from './dto/create-preference.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createCheckoutPreference(createPreferenceDto: CreatePreferenceDto): Promise<{
        init_point: string;
    } | {
        error: string;
    }>;
}
