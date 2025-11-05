import express from 'express';
import dotenv from 'dotenv';
import { sql } from './utils/db.js'
import authorRoutes from "./routes/authorRoutes.js"
import { v2 as cloudinary } from 'cloudinary';
import { connectRabbitMQ } from './utils/rabbitmq.js';
import cors from 'cors';

cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_NAME!, 
        api_key: process.env.CLOUDINARY_API_KEY!, 
        api_secret: process.env.CLOUDINARY_SECRET!, // Click 'View API Keys' above to copy your API secret
    });

dotenv.config({ quiet: true });

async function initDB() {
    try {
        await sql`
             CREATE TABLE IF NOT EXISTS blogs(
             id SERIAL PRIMARY KEY,
             title VARCHAR(255) NOT NULL,
             description VARCHAR(255) NOT NULL,
             blogcontent TEXT NOT NULL,
             image VARCHAR(255) NOT NULL,
             category VARCHAR(255) NOT NULL,
             author VARCHAR(255) NOT NULL,
             create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
             );
        `;

        await sql`
             CREATE TABLE IF NOT EXISTS comments(
             id SERIAL PRIMARY KEY,
             comment VARCHAR(255) NOT NULL,
             userid VARCHAR(255) NOT NULL,
             username VARCHAR(255) NOT NULL,
             blogid VARCHAR(255) NOT NULL,
             create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
             );
        `;
        await sql`
             CREATE TABLE IF NOT EXISTS savedblogs(
             id SERIAL PRIMARY KEY,
             userid VARCHAR(255) NOT NULL,
             blogid VARCHAR(255) NOT NULL,
             create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
             );
        `;

        console.log("Database Initialized Successfully....")
    } catch (error) {
        console.log("Error in DB",error);
    }
}

const PORT = process.env.PORT;
const app = express();

app.use(express.json());
app.use(cors());


connectRabbitMQ();

app.use("/api/v1", authorRoutes);

initDB().then(() => {
    app.listen(PORT, () => {
        console.log("Author Server running on port: ", PORT);
    });
});