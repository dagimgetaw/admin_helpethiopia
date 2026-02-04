import VolunteerModel from "../models/volnteer.model.js";

const GetRegisteredUsers = async (req, res, next) => {
  try {
    const users = await VolunteerModel.find();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

const GetRegisteredUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const user = await VolunteerModel.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

export { GetRegisteredUsers, GetRegisteredUserById };
