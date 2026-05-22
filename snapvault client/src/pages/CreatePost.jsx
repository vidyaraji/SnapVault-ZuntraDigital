import { useState } from "react";
import API from "../api/axios";

const CreatePost = () => {

  const [title, setTitle] = useState("");

  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append("title", title);
      formData.append("image", image);

      const token = localStorage.getItem("token");

      await API.post(
        "/posts",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Post Created");

      window.location.href = "/";

    } catch (error) {

      console.log(error);

      alert("Failed");

    }

  };

  return (

    <div className="flex justify-center mt-10">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white shadow-lg rounded-xl p-6"
      >

        <h1 className="text-2xl font-bold mb-4">
          Create Post
        </h1>

        <input
          type="text"
          placeholder="Post Title"
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          className="w-full bg-black text-white p-3 rounded-lg"
        >
          Create
        </button>

      </form>

    </div>

  );

};

export default CreatePost;