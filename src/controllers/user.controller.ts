import { Request, Response } from "express";
import { IUser } from "../types/interfaces/user.interface";
import { addUser, deleteUser, getAllUsers, getAllUsersWithAddresses, getUserByID, updateUser } from "../models/user.model";

// Create
export const addUserController = async (
  req: Request<{}, {}, Omit<IUser, "id">>,
  res: Response
) => {
  try {
    const { name, email, gender, salary, date_of_birth } = req.body;

    if (!name || !email || !gender || !salary || !date_of_birth) {
      return res.status(400).json({
        success: false,
        message: "All user details are required!",
      });
    }

    const response = await addUser(name, email, gender, salary, date_of_birth);
    return res.status(response.success ? 201 : 500).json(response);
  } catch (error) {
    console.log("add user",error)
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Read all users with pagination
export const getAllUsersController = async (
  req: Request<{}, {}, {}, { limit?: string; page?: string }>,
  res: Response
) => {
  try {
    const limit = parseInt(req.query.limit || "10", 10);  
    const page = parseInt(req.query.page || "1", 10);    

    const response = await getAllUsers(limit, page);
    return res.status(response.success ? 200 : 500).json(response);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      data: [],
    });
  }
};

// Read one
export const getUserByIDController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Valid user ID is required",
      });
    }

    const response = await getUserByID(id);
    return res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Update
export const updateUserController = async (
  req: Request<{ id: string }, {}, Partial<IUser>>,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Valid user ID is required",
      });
    }

    const values = req.body;
    if (!Object.keys(values).length) {
      return res.status(400).json({
        success: false,
        message: "Enter at least one field to update!",
      });
    }

    const response = await updateUser(id, values);
    return res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Delete
export const deleteUserController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Valid user ID is required",
      });
    }

    const response = await deleteUser(id);
    return res.status(response.success ? 200 : 404).json(response);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAllUsersWithAddressesController = async (req:Request, res:Response) => {
  try {
    const response = await getAllUsersWithAddresses();
    return res.status(response.success ? 200 : 404).json(response);

  } catch (error) {
     return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
