import { userInfo } from "node:os";
import { pool } from "../../db";
import { userController } from "../users/user.controller";
import bcrypt from "bcryptjs";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../../confiq";

const loginUserIntoDB = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;
  const user = await pool.query(
    `
            SELECT * FROM users WHERE email=$1
        `,
    [email],
  );

  if (user.rowCount === 0) {
    throw new Error("Invalid credentials!");
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);

  if (!matchPassword) {
    throw new Error("Invalid credentials!");
  }

  if (!user.rows[0].is_active) {
    throw new Error("Access denied!");
  }
  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };

  const accessToken = jwt.sign(jwtPayload, config.token, {
    expiresIn: "1h",
  });
  const refreshToken = jwt.sign(jwtPayload, config.refreshToken, {
    expiresIn: "10d",
  });

  delete user.rows[0].password;
  return { accessToken, refreshToken, user: user.rows[0] };
};

const generateAccessToken = async (token: string) => {
  if (!token) {
    throw new Error("Unauthorized access!!");
  }

  const decode = jwt.verify(token as string, config.refreshToken) as JwtPayload;

  const user = await pool.query(
    `
            SELECT * FROM users WHERE email = $1
        `,
    [decode.email],
  );

  if (user.rowCount === 0) {
    throw new Error("User no found!!");
  }

  if (!user.rows[0].is_active) {
    throw new Error("Forbidden!!");
  }

  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role,
  };

  const accessToken = jwt.sign(jwtPayload, config.token, {
    expiresIn: "1h",
  });

  return {accessToken};

};

export const authService = {
  loginUserIntoDB,
  generateAccessToken,
};
