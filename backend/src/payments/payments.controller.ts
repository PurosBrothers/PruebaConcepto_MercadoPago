import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';

@Controller('api/payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async createPayment(@Body() createPaymentDto: CreatePaymentDto) {
    try {
      const response = await this.paymentsService.createPayment(createPaymentDto);
      return response;
    } catch (error) {
      console.error('Error MP:', error);
      return { error: 'Error creating payment' };
    }
  }
}
