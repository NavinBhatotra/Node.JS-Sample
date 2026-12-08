import { createUser, deleteUser, getUser } from "../services/user.services.js";

const getUserController = async (req, res) => {

    if (!req.params.id) {
        return res.status(400).json({
            success: false,
            message: "User ID is required",
        })
    }

    const user = await getUser(req.params.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    res.json({
        success: true,
        message: "User fetched successfully",
        data: user
    });
}

const createUserController = async (req, res) => {
    const { firstName, lastName, email, age, role, password } = req.body;

    if (!firstName || !lastName || !email || !age || !password) {
        return res.status(400).json({
            success: false,
            message: "Missing required fields",
        });
    }

    const userData = { firstName, lastName, email, age, password };
    if (role) {
        userData.role = role;
    }

    const newUser = await createUser(userData);

    if (!newUser) {
        return res.status(500).json({
            success: false,
            message: "Error creating user",
        });
    }

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser
    });
}

const deleteUserController = async (req, res) => {
    if (!req.params.id) {
        return res.status(400).json({
            success: false,
            message: "User ID is required",
        });
    }

    // Call the service to delete the user
    const deletedUser = await deleteUser(req.params.id);

    if (!deletedUser) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    res.json({
        success: true,
        message: "User deleted successfully",
        data: deletedUser
    });
}

export { createUserController, getUserController, deleteUserController }; 