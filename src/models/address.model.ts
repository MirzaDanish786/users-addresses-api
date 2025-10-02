import { ResultSetHeader, RowDataPacket } from "mysql2";
import db from "../config/db";
import { IAddress } from "../types/interfaces/address.interface";
import { IResponse } from "../types/interfaces/response.interface";

export const addAddress = async (
  user_id: number,
  street: string,
  city: string,
  state: string
): Promise<IResponse<IAddress>> => {
  try {
    const [result] = await db.query<ResultSetHeader>(
      "INSERT INTO addresses (user_id, street, city, state) VALUES (?, ?, ?, ?)",
      [user_id, street, city, state]
    );

    if (result.affectedRows === 0) {
      return {
        success: false,
        message: "Failed to add address",
      };
    }
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM addresses WHERE id = ?",
      [result.insertId]
    );

    const address = rows[0] as IAddress;

    return {
      success: true,
      message: "Address added successfully!",
      data: address,
    };
  } catch (error) {
    console.error(error);
    return {
      success: false,
      message: "Database Error",
    };
  }
};
export const getAddressByUserId = async (user_id: number):Promise<IResponse<IAddress>> => {
    try {
        const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM addresses WHERE user_id = ?', [user_id]);
        return {
            success: true,
            message: 'Address fetched successfully!',
            data: rows[0] as IAddress,
        }

    } catch (error) {
         console.error(error);
    return {
      success: false,
      message: "Database Error",
    };
    }    
}

export const getAllAddresses = async ():Promise<IResponse<IAddress[]>> => {
  try {
    const [rows] = await db.query<RowDataPacket[]>('SELECT * FROM addresses');
    if(rows.length === 0){
      return {
        success: false,
        message: "DB error"
      }
    }
    return {
      success: true,
      message: "Addresses fetched successfully!",
      data: rows as IAddress[],
    }
  } catch (error) {
     console.error(error);
    return {
      success: false,
      message: "Database Error",
    };
  }
}

export const updateAddress = async (
  id: number,
  payload: Partial<Omit<IAddress, "user_id">>
): Promise<IResponse<IAddress>> => {
  try {
    const keys = Object.keys(payload);
    const values = Object.values(payload);
    const allowedKeys = ["street", "city", "state"];
    const isValid = keys.every((key) => allowedKeys.includes(key));
    if (!isValid) {
      return {
        success: false,
        message: "Enter valid field(s)",
      };
    }
    if (keys.length === 0) {
      return {
        success: false,
        message: "No fields provided to update",
      };
    }
    const setClause = keys.map((key) => `${key} = ?`).join(", ");
    const [result] = await db.query<ResultSetHeader>(
      `UPDATE addresses SET ${setClause} WHERE id = ?`,
      [...values, id]
    );
    if (result.affectedRows === 0) {
      return {
        success: false,
        message: "Address not found or nothing to update",
      };
    }
    return {
      success: true,
      message: "Address updated successfully!",
    };
  } catch (error: any) {
    console.error("Error updating address:", error);
    return {
      success: false,
      message: "Something went wrong while updating address",
    };
  }
};

export const deleteAddress = async(id: number):Promise<IResponse<IAddress>> =>{
  try {
    const [result] = await db.query<ResultSetHeader>('DELETE FROM addresses WHERE id = ?', [id]);
    if(result.affectedRows > 0){
      return {
        success: true,
        message: 'Address deleted successfully!',
      }
    }
    return {
      success: false,
      message: 'Fail to deleted address'
    }
  } catch (error) {
     console.error(error);
    return {
      success: false,
      message: "Something went wrong while deleting address",
    };
  }
}