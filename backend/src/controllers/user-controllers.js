import pkg from 'jsonwebtoken';
import User from "../models/User.js";
import { hash, compare } from "bcrypt";
import { createToken } from "../utils/token-manager.js";
import { COOKIE_NAME } from '../utils/constants.js';

export const getAllUsers = async (req, res, next) =>{
    try {
        const users = await User.find();
        return res.status(200).json({message:"OK", users});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"ERROR",cause: error.message});
    }
};

export const userSignup = async (req, res, next) =>{
    try {
        // user data from req body
        const { name, email, password } = req.body;
        const existingUser = await User.findOne({email});
        if(existingUser) return res.status(400).json({message:"ERROR", cause: "User already exists. Please login instead."});
        const hashedPassword = await hash(password, 10);
        const user = new User({ name, email, password: hashedPassword });
        const users = await User.find();
        await user.save();

        // create token and send in cookie
        res.clearCookie(COOKIE_NAME,{
            path: "/",
            domain: "localhost",
            httpOnly: true,
            signed: true
        });

        const token = createToken(user._id.toString(), user.email, "7d");
        const expires = new Date(Date.now() + 7*24*60*60*1000); // 7 days from now
        expires.setDate(expires.getDate() + 7);
        res.cookie(COOKIE_NAME, token ,{
            path: "/",
            domain: "localhost",
            expires: expires,
            httpOnly: true,
            signed: true
        });

        return res.status(201).json({message:"OK", id: user._id.toString()});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"ERROR",cause: error.message});
    }
};
export const userLogin = async (req, res, next) =>{
    try {
        // user data from req body
        const { email, password } = req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.status(400).json({message:"ERROR", cause: "User does not exist. Please signup first."});
        }
        const isPasswordCorrect = await compare(password, user.password);
        if(!isPasswordCorrect){
            return res.status(400).send("Password is incorrect.");
        }

        // create token and send in cookie
        res.clearCookie(COOKIE_NAME,{
            path: "/",
            domain: "localhost",
            httpOnly: true,
            signed: true
        });

        const token = createToken(user._id.toString(), user.email, "7d");
        const expires = new Date(Date.now() + 7*24*60*60*1000); // 7 days from now
        expires.setDate(expires.getDate() + 7);
        res.cookie(COOKIE_NAME, token ,{
            path: "/",
            domain: "localhost",
            expires: expires,
            httpOnly: true,
            signed: true
        });
        return res.status(200).json({message:"OK", id: user._id.toString()});
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"ERROR",cause: error.message});
    }
};

