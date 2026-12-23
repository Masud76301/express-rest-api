import type { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body)
   
    // console.log(result);
    res.status(201).json({
      success: true,
      message: "User Created",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}


const getAllUsers = async (req: Request, res: Response) => {
console.log("From Controller",req.user);
  
  try {
    const result = await userService.getAllUserFromDB ();

    res.status(200).json({
      success: true,
      message: "User Created",
      data: result.rows,
    });
  } catch (error: any) { 
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const getSingleUser = async (req: Request, res: Response) => {
  
  try {
    
    const { id } = req.params;
    const result = await userService.getSingleUserFromDB(id as string);

    res.status(200).json({
      success: true,
      message: "User Created",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};


const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.updateUserFromDB(req.body,id as string)

    

    res.status(200).json({
      success: true,
      message: "User Successful Updated ",
      data: result.rows[0],
    });

    console.log(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await userService.deleteUserFromDB(id as string)

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User Not Found ",
      });
    }

    res.status(200).json({
      success: true,
      message: "User Deleted Successful ",
      data: result.rows[0],
    });

    console.log(result);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
}

export const userController = {
    createUser,
    getAllUsers,
    getSingleUser,
    updateUser,
    deleteUser

}