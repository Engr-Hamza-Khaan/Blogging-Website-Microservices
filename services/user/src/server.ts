import express from 'express';
import dotenv from 'dotenv';
import connectDB from './utils/db.js';
import userRoutes from './routes/userRoutes.js';
import { v2 as cloudinary } from 'cloudinary';
import cors from "cors";

dotenv.config();

cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_NAME!, 
        api_key: process.env.CLOUDINARY_API_KEY!, 
        api_secret: process.env.CLOUDINARY_SECRET!, // Click 'View API Keys' above to copy your API secret
    });

const app = express();
const PORT = process.env.PORT;


app.use(express.json());
app.use(cors());

app.use('/api/v1', userRoutes);

app.listen(PORT, () => {
    console.log("User Server is running on port:", PORT);
    connectDB();
});