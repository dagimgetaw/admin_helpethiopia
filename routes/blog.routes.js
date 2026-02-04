import { Router } from "express";
import {
  upload,
  CreateBlog,
  GetBlog,
  GetBlogById,
  UpdateBlog,
  DeleteBlog,
} from "../controller/blog.controller.js";
import { AuthToken } from "../middleware/auth.middleware.js";

const BlogRoute = Router();

const handleFileUpload = (req, res, next) => {
  upload.single("file")(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || "File upload error",
      });
    }
    next();
  });
};

BlogRoute.post("/create-blog", AuthToken, handleFileUpload, CreateBlog);
BlogRoute.put("/update-blog/:id", AuthToken, handleFileUpload, UpdateBlog);
BlogRoute.get("/get-blog", AuthToken, GetBlog);
BlogRoute.get("/get-blog/:id", AuthToken, GetBlogById);
BlogRoute.delete("/delete-blog/:id", AuthToken, DeleteBlog);

export default BlogRoute;
