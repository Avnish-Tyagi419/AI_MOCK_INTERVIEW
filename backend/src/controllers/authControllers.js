import User from "../models/User.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";


const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "All fields are required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid Credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(httpStatus.UNAUTHORIZED).json({ message: "Invalid Credentials" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        res.status(httpStatus.OK).json({
            message: "Login Succesfull",
            token: token,
            user: { id: user._id, name: user.name, email: user.email }
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ mesage: "Something went wrong" });
    }
}

const signup = async (req, res) => {
    try {
        const { name, email, password, isVerified } = req.body;

        console.log("12ef");
        console.log("name and email = ", name, email);

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All Fields Are Required" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({ message: "Email Already Exists" });
        }

        if (!isVerified) {
            return res.json({ isVerified: false });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await User.create({ name, email, password: hashedPassword });

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

        console.log(token);
        console.log("new User");
        console.log(newUser);
        res.status(200).json({
            message: "Signup successfull",
            token: token,
            user: { id: newUser._id, name: newUser.name, email: newUser.email }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong" });
    }
}

const googleAuth = async (req, res) => {
    try {

        const { token } = req.body;

        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: process.env.GOOGLE_CLIENT_ID
        });

        const payload = ticket.getPayload();
        const { email, name, picture, sub: googleId } = payload;

        let user = await User.findOne({ email });

        let login = true;

        if (!user) {
            user = await User.create({ name, email, photo: picture, googleId });
            login = false;
        } else if (!user.googleId) {
            user.googleId = googleId;
            user.photo = picture
            await user.save();
        }

        const token_ = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        res.status(200).json({

            message: login ? "Login successfull" : "Signup Successfull",
            token: token_,
            user: { id: user._id, name: user.name, email: user.email }
        });
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: "Something went wrong" });

    }
}

export { login, signup, googleAuth };
