import { MercadoPagoConfig, Preference } from "mercadopago";
import config from "../config/env.config.js";

const client = new MercadoPagoConfig({ accessToken: config.accessToken });

export const createCheckoutPreference = async (req, res) => {
  try {
    const { title, unitPrice, quantity } = req.body;

const preferenceData = {
  items: [
    {
      title: title || "Producto de prueba",
      unit_price: Number(unitPrice) || 100,
      quantity: Number(quantity) || 1
    }
  ],
  back_urls: {
    success: "http://localhost:3000/payments/success",
    failure: "http://localhost:3000/payments/failure",
    pending: "http://localhost:3000/payments/pending"
  }
  // auto_return removido
};

    const preference = new Preference(client);
    const response = await preference.create({ body: preferenceData });

    res.json({ init_point: response.init_point });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error creating preference" });
  }
};