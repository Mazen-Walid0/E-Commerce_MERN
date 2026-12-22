import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { loadEnvFile } from "node:process";

loadEnvFile();

interface RegisterParams {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface LoginParams {
  email: string;
  password: string;
}

export const register = async ({
  firstName,
  lastName,
  email,
  password,
}: RegisterParams) => {
  const findUser = await userModel.findOne({ email });

  if (findUser) {
    return { data: "User already exists!", statusCode: 400 };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new userModel({
    firstName,
    lastName,
    email,
    password: hashedPassword,
  });
  await newUser.save();

  return { data: generateJWT({firstName, lastName, email}), statusCode: 201 };
};

export const login = async ({ email, password }: LoginParams) => {
  const findUser = await userModel.findOne({ email });

  if (!findUser) {
    return { data: "Incorrect email or password!", statusCode: 400 };
  }

  const passwordMatch = await bcrypt.compare(password, findUser.password);
  if (passwordMatch) {
    return { data: generateJWT({email, firstName: findUser.firstName, lastName: findUser.lastName}), statusCode: 200 };
  }
  return { data: "Incorrect email or password!", statusCode: 400 };
};

const generateJWT = (data: any) => {
  const jwtSecret = process.env.JWT_SECRET;
  const jwtExpiresIn = process.env.JWT_EXPIRES_IN as jwt.SignOptions["expiresIn"];

  if (!jwtSecret || !jwtExpiresIn) {
    throw new Error("JWT_SECRET and JWT_EXPIRES_IN must be defined");
  }

  return jwt.sign(
    data,
    jwtSecret,
    { expiresIn: jwtExpiresIn },
  );
};
