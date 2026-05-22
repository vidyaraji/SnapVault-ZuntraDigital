import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";


function App() {

  return (
    

    <BrowserRouter>
    <Navbar/>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/create"
          element={<ProtectedRoute> <CreatePost /> </ProtectedRoute>}
        />

        <Route
          path="/profile"
          element={ <ProtectedRoute> <Profile /> </ProtectedRoute>}
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;