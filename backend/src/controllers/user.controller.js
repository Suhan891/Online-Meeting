import User from "../model/user.model.js";
import crypto from "crypto";
import httpStatus from "http-status"
import bcrypt, {hash} from "bcrypt"

export const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: "Please provide required details" });
    }

    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(httpStatus.NOT_FOUND).json({ message: "User Does not Exists" });
        }

        const passMatch = await bcrypt.compare(password, user.password);
        if (!passMatch) {
            return res.status(httpStatus.NOT_ACCEPTABLE).json({ message: "Wrong Password" });
        }

        const token = crypto.randomBytes(20).toString("hex");
        user.token = token;

        await user.save();     // Will now work because schema has token field

        return res.status(httpStatus.CREATED).json({ 
            message: "Token Created Successfully", 
            token 
        });

    } catch (error) {
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({ 
            message: `Login Unsuccessful: ${error.message}` 
        });
    }
}

export const register = async (req, res) => {
    try {
        const { name, username, password } = req.body;

        const user = await User.findOne({ username });

        if (user) {
            return res.status(httpStatus.FOUND).json({ message: "User already Exists" });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            username,
            password: hashPassword,
        });

        await newUser.save();
        console.log("New user saved:", newUser);

        return res.status(httpStatus.CREATED).json({ message: "User registered successfully" });

    } catch (error) {
        console.error(error);  
        return res.status(500).json({ 
            message: `Something went wrong: ${error.message}` 
        });
    }
}
