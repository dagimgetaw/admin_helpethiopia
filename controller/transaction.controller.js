import ChapaPayment from "../models/chapa.model.js";

const GetAllChapaTransaction = async (req, res, next) => {
  try {
    const payment = await ChapaPayment.find();
    res.status(200).json(payment);
  } catch (error) {
    next(error);
  }
};

export { GetAllChapaTransaction };
