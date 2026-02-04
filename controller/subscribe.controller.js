import SubscribeModel from "../models/subscribe.model.js";

const GetSubscribeUser = async (req, res, next) => {
  try {
    const users = await SubscribeModel.find();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

export { GetSubscribeUser };
