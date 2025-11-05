import express from 'express';
import { isAuth } from '../middlewares/authMiddleware.js';
import { createBlog, deleteBlog, updateBlog } from '../controllers/authorController.js';
import uploadFile from '../middlewares/multer.js';

const router = express.Router();

router.post("/blog/new", isAuth, uploadFile, createBlog);
router.post("/blog/:id", isAuth, uploadFile, updateBlog);
router.delete("/blog/:id", isAuth, deleteBlog);

export default router;