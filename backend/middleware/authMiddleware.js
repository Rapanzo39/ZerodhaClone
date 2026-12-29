// const jwt = require("jsonwebtoken");

// module.exports = (req, res, next) => {
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//         return res.status(401).json({
//             message: "No valid token provided",
//         });
//     }

//     const token = authHeader.split(" ")[1];

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         req.user = decoded;

//         next();
//     } catch (err) {
//         return res.status(401).json({
//             message: "Invalid or expired token",
//         });
//     }
// };


const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log("Authorization header received:", !!authHeader);

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "No valid token provided",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("JWT verified successfully");
    console.log("User ID:", decoded.id);

    req.user = decoded;
    next();

  } catch (err) {
    console.log("JWT verification error:", err.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};