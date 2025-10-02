import { Request, Response } from "express";
import { IAddress } from "../types/interfaces/address.interface";
import { addAddress, deleteAddress, getAddressByUserId, getAllAddresses, updateAddress } from "../models/address.model";

export const addAddressController = async (
  req: Request<{ user_id: string }, {}, Partial<IAddress>>,
  res: Response
) => {
  try {
    const user_id = parseInt(req.params.user_id, 10);

    if (isNaN(user_id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user_id",
      });
    }

    const { street, city, state } = req.body;

    if (!street || !city || !state) {
      return res.status(400).json({
        success: false,
        message: "Please provide street, city, and state",
      });
    }

    const response = await addAddress(user_id, street, city, state);

    if (!response.success) {
      return res.status(500).json(response);
    }

    return res.status(201).json(response); 
  } catch (error) {
    console.error("Error in addAddressController:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getAddressByUserIdController = async (req:Request<{user_id:string}>, res: Response) => {
    try {
        const user_id = parseInt(req.params.user_id, 10)
        if(isNaN(user_id)){
              return res.status(400).json({
        success: false,
        message: "Invalid user_id",
      });
        }
        const response = await getAddressByUserId(user_id);
         if (!response.success) {
      return res.status(500).json(response);
    }

    return res.status(200).json(response); 

    } catch (error) {
         console.error( error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
    }
    
}

export const getAllAddressesController = async (req:Request, res:Response) => {
  try {
    const response = await getAllAddresses();
    if(!response.success){
      return res.status(404).json(response)
    }
    return res.status(200).json(response)
  } catch (error) {
      console.error( error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}

export const updateAddressController = async (
  req: Request<{ id: string }, {}, Partial<IAddress>>,
  res: Response
) => {
  try {
    const id = parseInt(req.params.id, 10);
    const vals = req.body;

    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid id",
      });
    }

    const response = await updateAddress(id, vals);

    return res.status(response.success ? 200 : 400).json(response);
  } catch (error: any) {
  console.error( error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const deleteAddressConroller = async (req:Request<{id: string}>, res: Response) => {
  try {
    const id = parseInt(req.params.id, 10);
    if(isNaN(id)){
       return res.status(400).json({
        success: false,
        message: "Invalid id",
      });
    }
    const response = await deleteAddress(id);
    return res.status(response.success ? 200 : 400).json(response);

  } catch (error) {
     console.error( error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
}
