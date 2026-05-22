import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {

  try {

    // GET TOKEN FROM HEADER
    const authHeader = req.headers.authorization;

    // CHECK TOKEN EXISTS
    if (!authHeader) {

      return res.status(401).json({
        message: "No token provided"
      });

    }

    // FORMAT:
    // Bearer token_here
    const token = authHeader.split(" ")[1];

    // VERIFY TOKEN
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // SAVE USER DATA
    req.user = decoded;

    next();

  } catch (error) {

    res.status(401).json({
      message: "Invalid token"
    });

  }

};

export default authMiddleware;