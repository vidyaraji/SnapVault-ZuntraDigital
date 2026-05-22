import { Link } from "react-router-dom";

const Navbar = () => {

    const token = localStorage.getItem("token");

    const logoutHandler = () => {

        localStorage.removeItem("token");

        window.location.href = "/login";

    };

  return (

    

    <div className="flex gap-4">

  <Link to="/create">
    <button className="bg-black text-white px-4 py-2 rounded-full">
      Create
    </button>
  </Link>
  
  <Link to="/profile">
  <button className="border px-4 py-2 rounded-full">
    Profile
  </button>
</Link>

  {
    token ? (

      <button
        onClick={logoutHandler}
        className="border px-4 py-2 rounded-full"
      >
        Logout
      </button>

    ) : (

      <Link to="/login">
        <button className="border px-4 py-2 rounded-full">
          Login
        </button>
      </Link>

    )
  }

</div>

  );

};

export default Navbar;