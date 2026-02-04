import MessageModel from "../models/message.model.js";

const GetMessages = async (req, res, next) => {
  try {
    const messages = await MessageModel.find();
    res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

export { GetMessages };
