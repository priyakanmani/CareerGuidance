


// // const jwt = require("jsonwebtoken");
// // const Manager = require("../models/Manager");

// // const authenticate = async (req, res, next) => {
// //   try {
// //     // Check for token in Authorization header
// //     const authHeader = req.headers.authorization || "";
// //     const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

// //     if (!token) {
// //       return res.status(401).json({ 
// //         success: false,
// //         message: "Authentication token required" 
// //       });
// //     }

// //     // Verify the token
// //     const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-for-development');
    
// //     // Find the manager to ensure they still exist and are active
// //     const manager = await Manager.findById(decoded.id);
    
// //     if (!manager) {
// //       return res.status(401).json({ 
// //         success: false,
// //         message: "Invalid token. User not found." 
// //       });
// //     }

// //     if (!manager.isActive) {
// //       return res.status(401).json({ 
// //         success: false,
// //         message: "Account is deactivated. Please contact administrator." 
// //       });
// //     }

// //     // Attach user information to the request
// //     req.user = {
// //       id: manager._id,
// //       email: manager.email,
// //       role: manager.role,
// //       shop: manager.shop,
// //       shopId: manager.shop.id
// //     };

// //     next();
// //   } catch (err) {
// //     console.error("Auth error:", err);
    
// //     if (err.name === "TokenExpiredError") {
// //       return res.status(401).json({ 
// //         success: false,
// //         message: "Token expired. Please log in again." 
// //       });
// //     }
    
// //     if (err.name === "JsonWebTokenError") {
// //       return res.status(401).json({ 
// //         success: false,
// //         message: "Invalid token. Please log in again." 
// //       });
// //     }
    
// //     return res.status(500).json({ 
// //       success: false,
// //       message: "Authentication server error." 
// //     });
// //   }
// // };

// // module.exports = { authenticate };




// const jwt = require("jsonwebtoken");
// const Manager = require("../models/Manager");

// const authenticate = async (req, res, next) => {
//   try {
//     // Check for token in Authorization header
//     const authHeader = req.headers.authorization || "";
//     const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

//     if (!token) {
//       return res.status(401).json({ 
//         success: false,
//         message: "Authentication token required" 
//       });
//     }

//     // Verify the token
//     const decoded = jwt.verify(
//       token, 
//       process.env.JWT_SECRET || 'fallback-secret-for-development'
//     );
    
//     // Find the manager to ensure they still exist and are active
//     const manager = await Manager.findById(decoded.id).populate('shop');
    
//     if (!manager) {
//       return res.status(401).json({ 
//         success: false,
//         message: "Invalid token. User not found." 
//       });
//     }

//     if (!manager.isActive) {
//       return res.status(401).json({ 
//         success: false,
//         message: "Account is deactivated. Please contact administrator." 
//       });
//     }

//     // Attach user information to the request
//     req.user = {
//       id: manager._id,
//       email: manager.email,
//       role: manager.role,
//       isAdmin: manager.role === "admin",
//       shop: manager.shop,
//       shopId: manager.shop?._id || manager.shop // Safe handling for both populated and non-populated cases
//     };

//     next();
//   } catch (err) {
//     console.error("Auth error:", err);
    
//     if (err.name === "TokenExpiredError") {
//       return res.status(401).json({ 
//         success: false,
//         message: "Token expired. Please log in again." 
//       });
//     }
    
//     if (err.name === "JsonWebTokenError") {
//       return res.status(401).json({ 
//         success: false,
//         message: "Invalid token. Please log in again." 
//       });
//     }
    
//     return res.status(500).json({ 
//       success: false,
//       message: "Authentication server error." 
//     });
//   }
// };

// module.exports = authenticate;



const jwt = require("jsonwebtoken");
const Manager = require("../models/Manager");

const authenticate = async (req, res, next) => {
  try {
    // Extract token from Authorization header
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: "Authentication token required" 
      });
    }

    
const auth = (req, res, next) => {
  const token = req.cookies?.token || (req.headers.authorization || '').split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};


    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret-for-development');

    // Find manager and populate shop details
    const manager = await Manager.findById(decoded.id).populate('shop');

    if (!manager) {
      return res.status(401).json({ 
        success: false,
        message: "Invalid token. User not found." 
      });
    }

    if (!manager.isActive) {
      return res.status(401).json({ 
        success: false,
        message: "Account is deactivated. Please contact administrator." 
      });
    }

    // Attach user info to request
    req.user = {
      id: manager._id,
      email: manager.email,
      role: manager.role,
      isAdmin: manager.role === "admin",
      shop: manager.shop,
      shopId: manager.shop?._id || manager.shop // Handles populated or plain ID
    };

    next();

  } catch (err) {
    console.error("Auth error:", err);

    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ 
        success: false,
        message: "Token expired. Please log in again." 
      });
    }

    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({ 
        success: false,
        message: "Invalid token. Please log in again." 
      });
    }

    return res.status(500).json({ 
      success: false,
      message: "Authentication server error." 
    });
  }
};

module.exports = authenticate;
