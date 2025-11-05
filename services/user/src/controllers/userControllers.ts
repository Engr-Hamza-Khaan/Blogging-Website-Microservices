import type { Request, Response } from "express";
import User from "../models/User.js";
import jwt from 'jsonwebtoken';
import tryCatch from "../utils/tryCatch.js";
import type { AuthenticateRequest } from "../middleware/authMiddleware.js";
import getBuffer from "../utils/dataUri.js";
import { v2 as cloudinary } from 'cloudinary';
import { oauth2client } from "../utils/GoogleConfig.js";
import axios from 'axios';

export const loginUser = tryCatch(async (req, res) => {

    const { code } = req.body;

    if (!code) {
        res.status(400).json({
            message: "Authorization code is required...."
        });
        return;
    }

    const googleRes = await oauth2client.getToken(code);

    oauth2client.setCredentials(googleRes.tokens);

    const userRes = await axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token =${googleRes.tokens.access_token}`)

    const { email, name, picture } = userRes.data;

    let user = await User.findOne({ email });

    if (!user) {
        user = await User.create({
            name,
            email,
            image: picture,
        });
    }

    const token = jwt.sign({ user }, process.env.JWT_SECRET as string, {
        expiresIn: "5d",
    });

    res.status(200).json({
        message: "Login Successfully",
        token,
        user,
    });
})

export const myProfile = tryCatch(async (req: AuthenticateRequest, res) => {
    const user = req.user;
    res.json(user);
});

export const getUserProfile = tryCatch(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        res.status(404).json({
            message: "No user found...",
        });
        return;
    }

    res.json(user);
});

export const updateUser = tryCatch(async (req: AuthenticateRequest, res) => {
    const { name, instagram, facebook, linkedin, bio } = req.body;

    const user = await User.findByIdAndUpdate(
        req.user?._id, {
        name,
        instagram,
        facebook,
        linkedin,
        bio,
    },
        { new: true }
    );

    const token = jwt.sign({ user }, process.env.JWT_SECRET as string, {
        expiresIn: "5d",
    });

    res.json({
        message: "User Updated Successfully...",
        token,
        user,
    });
});

export const updateProfilePic = tryCatch(async (req: AuthenticateRequest, res) => {
    const file = req.file;

    if (!file) {
        res.status(400).json({
            message: "No file to Upload...",
        });
        return; 
    }

    const fileBuffer = getBuffer(file);

    if (!fileBuffer || !fileBuffer.content) {
        res.status(400).json({
            message: "Failed to generate buffer",
        });
        return;
    }
    
    const cloud = await cloudinary.uploader.upload(fileBuffer.content, {
        folder: "blogs",
    });

    const user = await User.findByIdAndUpdate(req.user?._id, {
        image: cloud.secure_url
    }, {new: true}
);

    const token = jwt.sign({ user }, process.env.JWT_SECRET as string, {
        expiresIn: "5d",
    });

    res.status(200).json({
        message: "Login Successfully",
        token,
        user,
    });
    
});