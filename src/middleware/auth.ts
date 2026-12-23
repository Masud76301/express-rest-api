import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../confiq";
import { pool } from "../db";

const auth = async (req:Request,res:Response,next:NextFunction) => {
    // console.log("This is protected route!");
    // console.log(req.headers.authorization);
    const token = req.headers.authorization
    if(!token) {
        res.status(401).json({
      success: false,
      message:"Unauthorized access!!"
    });
    }

    const decode = jwt.verify(token as string, config.token) as JwtPayload;

    const user = await pool.query(`
            SELECT * FROM users WHERE email = $1
        `, [decode.email])

    if (user.rowCount === 0) {
        res.status(404).json({
      success: false,
      message:"User no found!!"
    });
    }

    if (!user.rows[0].is_active){
        res.status(403).json({
      success: false,
      message:"Forbidden!!"
    });
    }

    
    next();
}

export default auth