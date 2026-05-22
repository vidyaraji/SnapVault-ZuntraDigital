import cloudinary from "../config/cloudinary.js";
import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    // multer gives uploaded file
    const filePath = req.file.path;

    // upload image to cloudinary
    const result = await cloudinary.uploader.upload(filePath);

    // create post in database
    const post = await Post.create({
      title: req.body.title,
      image: result.secure_url
    });

    res.status(201).json(post);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};


// GET POSTS
export const getPosts = async (req, res) => {

  try {

    const posts = await Post.find()
      .populate("createdBy", "username")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};