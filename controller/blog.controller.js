import multer from "multer";
import BlogModel from "../models/blog.model.js";
import path from "path";
import { marked } from "marked"; // Updated import for newer versions
import fs from "fs"; // Import fs module for file deletion
import { fileURLToPath } from "url";

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/images"); // Relative path
  },
  filename: (req, file, cb) => {
    cb(
      null,
      file.fieldname + "_" + Date.now() + path.extname(file.originalname),
    );
  },
});

// File filter
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase(),
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: fileFilter,
});

// Helper function to delete image file
const deleteImageFile = (filename) => {
  try {
    if (filename) {
      const imagePath = path.join(__dirname, "../public/images", filename);

      // Check if file exists
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
        return true;
      } else {
        return false;
      }
    }
    return false;
  } catch (error) {
    return false;
  }
};

// Create blog controller
const CreateBlog = async (req, res) => {
  try {
    // Validate required fields
    const { title, description, date, time } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Blog title is required",
      });
    }

    if (!description || !description.trim()) {
      return res.status(400).json({
        success: false,
        message: "Blog description is required",
      });
    }

    if (!time || !time.trim()) {
      return res.status(400).json({
        success: false,
        message: "Reading time is required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Featured image is required",
      });
    }

    // Convert markdown to HTML
    let htmlContent = "";
    try {
      htmlContent = marked.parse(description.trim());
    } catch (markdownError) {
      htmlContent = `<p>${description.trim()}</p>`;
    }

    // Create blog in database
    const blog = await BlogModel.create({
      title: title.trim(),
      description: description.trim(),
      contentHtml: htmlContent,
      file: req.file.filename,
      date: date || new Date().toLocaleDateString("en-GB"),
      time: time.trim(),
    });

    // Return success response
    res.status(201).json({
      success: true,
      message: "Blog created successfully",
      blog: {
        id: blog._id,
        title: blog.title,
        file: blog.file,
        date: blog.date,
        time: blog.time,
        createdAt: blog.createdAt,
      },
    });
  } catch (error) {
    // Handle multer errors
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "File size too large. Maximum size is 5MB",
        });
      }
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    // Handle other errors
    res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
      //   error: process.env.NODE_ENV === "development" ? error.message : undefined,
    });
  }
};

const GetBlog = async (req, res) => {
  try {
    const blogs = await BlogModel.find().sort({ createdAt: -1 });
    // You can return both raw markdown + html
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const GetBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await BlogModel.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const UpdateBlog = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the blog first to get the old image filename
    const oldBlog = await BlogModel.findById(id);
    if (!oldBlog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    let updateData = {
      title: req.body.title,
      description: req.body.description,
      time: req.body.time,
    };

    // Handle image upload if file exists
    if (req.file) {
      // Delete old image file if a new one is being uploaded
      if (oldBlog.file) {
        deleteImageFile(oldBlog.file);
      }
      updateData.file = req.file.filename;
    }

    // Convert markdown to HTML if description exists
    if (req.body.description) {
      updateData.contentHtml = marked.parse(req.body.description);
    }

    const blog = await BlogModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      message: "Blog updated successfully",
      blog,
      success: true,
    });
  } catch (error) {
    // Handle validation errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: Object.values(error.errors)
          .map((err) => err.message)
          .join(", "),
      });
    }

    res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
};

const DeleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    // Find the blog first to get the image filename
    const blog = await BlogModel.findById(id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    // Delete the image file
    if (blog.file) {
      deleteImageFile(blog.file);
    }

    // Delete the blog from database
    await BlogModel.findByIdAndDelete(id);

    res.status(200).json({
      message: "Blog deleted successfully",
      blog,
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || "Internal server error",
    });
  }
};

// Export both upload middleware and controller
export { upload, CreateBlog, GetBlog, GetBlogById, UpdateBlog, DeleteBlog };
