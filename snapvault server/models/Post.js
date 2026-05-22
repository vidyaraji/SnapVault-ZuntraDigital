import mongoose from "mongoose";

const postSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true });

export default mongoose.model("Post", postSchema);