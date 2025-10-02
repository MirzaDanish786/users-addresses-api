import { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import db from "../config/db.js";
import { IResponse } from "../types/interfaces/response.interface.js";
import { IUser, IUserWithAddress } from "../types/interfaces/user.interface.js";
import { IAddress } from "../types/interfaces/address.interface.js";

// GET all users with pagination
export const getAllUsers = async (
  limit: number,
  page: number
): Promise<IResponse<IUser[]>> => {
  try {
    const offset = (page - 1) * limit;

    const [countRows] = await db.query<RowDataPacket[]>(
      "SELECT COUNT(*) as total FROM users"
    );
    const total = (countRows[0] as any).total;

    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM users LIMIT ? OFFSET ?",
      [limit, offset]
    );

    return {
      success: true,
      data: rows as IUser[],
      message: "Users fetched successfully",
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
    };
  } catch (err) {
    console.error("Error in getAllUsers:", err);
    return { success: false, message: "Database error", data: [] };
  }
};


// GET user by ID
export const getUserByID = async (id: number): Promise<IResponse<IUser | null>> => {
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM users WHERE id = ?",
      [id]
    );

    if (rows.length > 0) {
      return { success: true, data: rows[0] as IUser, message: "User found" };
    } else {
      return { success: false, data: null, message: `User with ID ${id} not found` };
    }
  } catch (err) {
    console.error("Error in getUserByID:", err);
    return { success: false, data: null, message: "Database error" };
  }
};

// ADD new user
export const addUser = async (
  name: string,
  email: string,
  gender: string,
  salary: number,
  date_of_birth: string
): Promise<IResponse<IUser | null>> => {
  try {
    const [result] = await db.query<ResultSetHeader>(
      "INSERT INTO users (name, email, gender, salary, date_of_birth) VALUES (?, ?, ?, ?, ?)",
      [name, email, gender, salary, date_of_birth]
    );

    const [rows] = await db.query<RowDataPacket[]>(
      "SELECT * FROM users WHERE id = ?",
      [result.insertId]
    );

    return {
      success: true,
      message: "User created successfully!",
      data: rows.length ? (rows[0] as IUser) : null,
    };
  } catch (err) {
    console.error("Error in addUser:", err);
    return { success: false, message: "Database error", data: null };
  }
};

// DELETE user
export const deleteUser = async (id: number): Promise<IResponse<null>> => {
  try {
    const [result] = await db.query<ResultSetHeader>(
      "DELETE FROM users WHERE id = ?",
      [id]
    );

    return {
      success: result.affectedRows > 0,
      message:
        result.affectedRows > 0
          ? `User with ID ${id} deleted successfully.`
          : `No user found with ID ${id}.`,
      data: null,
    };
  } catch (err) {
    console.error("Error in deleteUser:", err);
    return { success: false, message: "Database error", data: null };
  }
};

// UPDATE user
export const updateUser = async (
  id: number,
  payload: Partial<Omit<IUser, "id">>
): Promise<IResponse<IUser | null>> => {
  try {
    const allowedKeys = ["name", "email", "gender", "salary", "date_of_birth"];
    const keys = Object.keys(payload);

    const isValidKeys = keys.every((key) => allowedKeys.includes(key));
    if (!isValidKeys) {
      return { success: false, message: "Invalid keys in payload", data: null };
    }

    const values = Object.values(payload);
    const setClause = keys.map((key) => `${key} = ?`).join(", ");

    const [result] = await db.query<ResultSetHeader>(
      `UPDATE users SET ${setClause} WHERE id = ?`,
      [...values, id]
    );

    if (result.affectedRows > 0) {
      const [rows] = await db.query<RowDataPacket[]>(
        "SELECT * FROM users WHERE id = ?",
        [id]
      );
      return {
        success: true,
        message: `User with ID ${id} updated successfully.`,
        data: rows[0] as IUser,
      };
    } else {
      return {
        success: false,
        message: `No user found with ID ${id} or no changes made.`,
        data: null,
      };
    }
  } catch (err) {
    console.error("Error in updateUser:", err);
    return { success: false, message: "Database error", data: null };
  }
};

// GET users with addresses:
export const getAllUsersWithAddresses = async (): Promise<IResponse<IUserWithAddress[]>> => {
  try {
    const [rows] = await db.query<RowDataPacket[]>(
      `SELECT 
         u.id AS user_id, u.name, u.email,
         a.id AS address_id, a.street, a.city, a.state
       FROM users u
       LEFT JOIN addresses a ON u.id = a.user_id`
    );

    const data: IUserWithAddress[] = rows.map(row => ({
      user: {
        id: row.user_id,
        name: row.name,
        email: row.email,
      },
      address: row.address_id
        ? {
            id: row.address_id,
            street: row.street,
            city: row.city,
            state: row.state,
          }
        : null,
    }));

    return {
      success: true,
      message: "Users with addresses fetched successfully!",
      data,
    };
  } catch (error: any) {
    console.error("Database error:", error);
    return {
      success: false,
      message: "Database error",
      data: [],
    };
  }
};

