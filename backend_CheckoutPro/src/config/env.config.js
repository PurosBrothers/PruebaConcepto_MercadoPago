import dotenv from "dotenv";
dotenv.config();

export default {
  accessToken: process.env.MP_ACCESS_TOKEN,
  port: process.env.PORT || 3000
};
