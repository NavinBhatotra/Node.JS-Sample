import User from "../models/user.model.js";

//Get the user by ID
const getUser = async (id) => {
    try {
        return await User.findOne({ _id: id, isActive: true });
    } catch (error) {
        console.error("Error fetching user:", error);
        return null;
    }
}

//Create a new user
const createUser = async (userData) => {
    try {
        const newUser = await User.create(userData);
        return newUser;
    } catch (error) {
        console.error("Error creating user:", error);
        return null;
    }
}

//Update an existing user by ID
const updateUser = async (id, userData) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(id, userData, { new: true });
        return updatedUser;
    } catch (error) {
        console.error("Error updating user:", error);
        return null;
    }
}

//Delete a user by ID
const deleteUser = async (id) => {
    try {
        return await User.findByIdAndUpdate(id, { isActive: false }, { new: true });
    } catch (error) {
        console.error("Error deleting user:", error);
        return null;
    }
}

export { getUser, createUser, updateUser, deleteUser };