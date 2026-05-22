import { useEffect, useState } from "react";
import API from "../api/axios";

const Home = () => {

  const [posts, setPosts] = useState([]);

  useEffect(() => {

    fetchPosts();

  }, []);

  const fetchPosts = async () => {

    try {

      const response = await API.get("/posts");

      console.log(response.data);

      setPosts(response.data);

    } catch (error) {

      console.log(error);

    }

  };

 return (

  <div className="p-4 columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">

    {
      posts.map((post) => (

        <div
          key={post._id}
          className="mb-4 break-inside-avoid rounded-xl overflow-hidden shadow-md hover:scale-105 transition"
        >

          <img
            src={post.image}
            alt={post.title}
            className="w-full rounded-xl"
          />

          <div className="p-3">

            <h3 className="font-semibold">
              {post.title}
            </h3>

            <p className="text-gray-500 text-sm">
              {post.createdBy?.username}
            </p>

          </div>

        </div>

      ))
    }

  </div>

);
}

export default Home;