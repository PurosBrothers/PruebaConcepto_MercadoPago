import { Controller, Post, Body } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePreferenceDto } from './dto/create-preference.dto';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('/checkout-pro')
  async createCheckoutPreference(@Body() createPreferenceDto: CreatePreferenceDto) {
    try {
      const response = await this.paymentsService.createCheckoutPreference(createPreferenceDto);
      return response;
    } catch (error) {
      console.error(error);
      return { error: 'Error creating preference' };
    }
  }
}
