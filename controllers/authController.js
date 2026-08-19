import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
export async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            res.status(400).json({
                message: "All Fields are mandaotry to be filled"
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            res.status(400).json({
                message: "Email is Already in used try a Different one😭😭"
            })
        }

        const hashpassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: hashpassword
        });
        res.status(201).json({
            message: "User Registered Successfully 🎈🎈",
            user: { id: user._id, name: user.name, email: user.email }
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

export async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({
                message: "All field are required and Fill it Professioally !"
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            res.status(401).json({
                message: "invalid Email or password"
            });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({
                message: "Invalud Email or Password"
            });
        }
        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );
        res.status(201).json({
            message: "Login Successfully !",
            token: token,
            user: { id: user._id, name: user.name, email: user.email }
        });
    }
    catch (error) {
        res.status(500).json({
            message: error.message
        })
    }


}