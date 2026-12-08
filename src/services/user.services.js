import User from "../models/user.model.js";
import logger from "../utils/logger.js";

//Get the user by ID
const getUser = async (id) => {
    try {
        return await User.findOne({ _id: id, isActive: true });
    } catch (error) {
        logger.error({
            err: new Error("Error fetching user"),
            operation: "Get User",
        })
        return null;
    }
}

//Create a new user
const createUser = async (userData) => {
    try {
        const newUser = await User.create(userData);
        return newUser;
    } catch (error) {
        logger.error({
            err: new Error("Error creating user"),
            operation: "Create User",
        })
        return null;
    }
}

//Update an existing user by ID
const updateUser = async (id, userData) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(id, userData, { new: true });
        return updatedUser;
    } catch (error) {
        logger.error({
            err: new Error("Error updating user"),
            operation: "Update User",
        })
        return null;
    }
}

//Delete a user by ID
const deleteUser = async (id) => {
    try {
        return await User.findByIdAndUpdate(id, { isActive: false }, { new: true });
    } catch (error) {
        logger.error({
            err: new Error("Error deleting user"),
            operation: "Delete User",
        })
        return null;
    }
}

export { getUser, createUser, updateUser, deleteUser };