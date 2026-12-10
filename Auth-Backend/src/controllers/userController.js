import userModels from "../models/userModels.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import config from "../config/config.js";

const userRegister = async (req, res) => {
  try {
    const { user, email, password } = req.body;

    const isAlreadyUser = await userModels.findOne({
      $or: [{ user }, { email }],
    });

    if (isAlreadyUser) {
      return res.status(409).json({
        message: "user and email already registered",
      });
    }

    const hashPassword = await bcrypt.hash(password, Number(config.SALT));

    const newUser = new userModels({
      user,
      email,
      password: hashPassword,
    });

    await newUser.save();

    const generateToken = jwt.sign({ user: newUser._id }, config.JWT_SECRET, {
      expiresIn: "1d",
    });

    return res.status(201).json({
      message: "user register sucessfully",
      user: { user, email },
      generateToken,
    });
  } catch (error) {
    return res.status(500).json({
      message: `error in userController.js file check properly ...! ${error}`,
    });
  }
};
export default userRegister;
