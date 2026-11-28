import redisClient from "../config/redisClient.js"
import nodemailer from "nodemailer";
import httpStatus from "http-status";
import User from "../models/User.js";
import bycrypt from "bcrypt";


const sendOtp = async (req, res) => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.MY_GMAIL,
            pass: process.env.MY_GMAIL_PASSWORD
        }
    });
    const { email } = req.body;

    if (!email) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Email must required" });
    }

    const otp = Math.floor(100000 + Math.random() * 900000);

    try {

        await redisClient.del(`otp:${email}`);

        await redisClient.set(`otp:${email}`, otp, { EX: 300 });

        await transporter.sendMail({
            from: process.env.MY_GMAIL,
            to: email,
            subject: "OTP from AI MOCK INTERVIEW",
            text: `Your OTP is ${otp} and it will expires in next 5 minutes`
        });


        return res.status(200).json({ success: true, message: "OTP sent successfully" });

    } catch (e) {
        console.error(e.message);

    }
}

const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    if (!email || !otp) {
        return res.status(httpStatus.BAD_REQUEST).json({ message: "Both Email and OTP are required" });
    }

    try {

        const storedOtp = await redisClient.get(`otp:${email}`);

        if (!storedOtp) {
            return res.status(httpStatus.BAD_REQUEST).json({
                success: false,
                message: "OTP Expired",
            });
        }

        if (storedOtp !== otp) {
            return res.status(httpStatus.BAD_REQUEST).json({
                success: false,
                message: "Invalid OTP",
            });
        }

        await redisClient.del(`otp:${email}`)

        return res.status(httpStatus.OK).json({
            success: true,
            message: "OTP Verified",
        });

    } catch (e) {
        console.error(e.message);
    }
}

const changePassword = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Both Email and Password are required" });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(httpStatus.BAD_REQUEST).json({ message: "Email does not exists" });
        }

        const salt = await bycrypt.genSalt(10);
        const hashedPass = await bycrypt.hash(password, salt);

        await User.updateOne({ $set: { password: hashedPass } });

        await user.save();

        return res.status(200).json({ message: "Password changed successfuly" });

    } catch (e) {
        console.log(e.message);
    }
}

export { sendOtp, verifyOtp, changePassword };