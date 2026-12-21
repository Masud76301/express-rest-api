import express, {
  type Application,
  type Request,
  type Response,
} from "express";

import { pool } from "./db";
import { userRouter } from "./module/users/user.route";
import { profileRoute } from "./module/profile/profile.route";
import { authRoute } from "./module/auth/auth.route";
import fs from 'fs'
const app: Application = express();


app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use((req,res,next) => {
  const log= `\nMethod : ${req.method} | URL : ${req.url} | Time : ${Date.now()}\n`;
  fs.appendFile("logger.txt",log, (err)=>{
    console.log(err);
  })
  next();
})

app.use("/api/v1/users",userRouter);
app.use("/api/v1/profile",profileRoute);
app.use("/api/v1/auth",authRoute);




app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: "This is root route",
    author: "MKM",
  });
});

export default app 
