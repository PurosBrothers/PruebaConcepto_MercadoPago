import { Payment } from "mercadopago";
import client from "../services/mercadopago.service.js";

export const createPayment = async (req, res) => {
  try {
    const { token, amount, description, paymentMethodId, email, docType, docNumber } = req.body;

    const payment = new Payment(client); // ← debe estar dentro del try

    const response = await payment.create({
      body: {
        transaction_amount: Number(amount),
        token: token,
        description: description,
        installments: 1,
        payment_method_id: paymentMethodId,
        payer: {
          email: email,
          identification: {
            type: docType,
            number: docNumber,
          },
        },
      },
    });

    res.json(response);

  } catch (error) {
    console.error("Error MP:", error);
    res.status(500).json({ error: "Error creating payment" });
  }
};