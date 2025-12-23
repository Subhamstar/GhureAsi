import jwt from 'jsonwebtoken'

// const verifyToken = (req, res, next) => {
//     const token = req.cookies.accessToken

//     if(!token) {
//         return res.status(401).json({success:false, message:"You're not authorised"})
//     }

//     // If token Exists then verify the token
//     jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
//         if(err) {
//             return res.status(401).json({success:false, message:"Invalid Token"})
//         }

//         req.user = user
//         next()  // Don't forget to call next
//     })

// }
// const verifyToken = (req, res, next) => {
//     const token = req.cookies.accessToken;

//     if (!token) {
//         return res.status(401).json({ success: false, message: "You're not authorised" });
//     }

//     jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
//         if (err) {
//             return res.status(401).json({ success: false, message: "Invalid Token" });
//         }

//         req.user = user;
//         next(); // Call the next middleware
//     });
// };

// export const verifyUser = (req, res, next) => {
//     verifyToken(req, res, next, () => {
//         if(req.user.id === req.params.id || req.user.role === 'admin') {
//             next()
//         } else {
//             return res.status(401).json({success:false, message:"You are not authenticated"})
//         }
//     })
// }

// export const verifyAdmin = (req, res, next) => {
//     verifyToken(req, res, next, () => {
//         if(req.user.role === 'admin') {
//             next()
//         } else {
//             return res.status(401).json({success:false, message:"You are not authorized"})
//         }
//     })
// }

// export const verifyUser = (req, res, next) => {
//   verifyToken(req, res, next);
// };

// // Middleware to verify admin
// export const verifyAdmin = (req, res, next) => {
//   verifyToken(req, res, () => {
//     if (req.user.role === 'admin') {
//       next();
//     } else {
//       return res.status(403).json({ success: false, message: "You are not authorized" });
//     }
//   });
// };

// export const verifyToken = (req, res, next) => {
//   const token = req.cookies.accessToken;

//   if (!token) {
//     return res.status(401).json({ success: false, message: "You're not authorized" });
//   }

//   jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
//     if (err) {
//       return res.status(401).json({ success: false, message: "Invalid Token" });
//     }

//     req.user = user;
//     next();
//   });
// };

// // New middleware - only verify token exists and is valid, no id check
// export const verifyUserOrAuth = (req, res, next) => {
//   verifyToken(req, res, next);
// };

// export const verifyUser = (req, res, next) => {
//   verifyToken(req, res, () => {
//     if (req.user.id === req.params.id || req.user.role === 'admin') {
//       next();
//     } else {
//       return res.status(403).json({ success: false, message: "You are not authenticated" });
//     }
//   });
// };

// export const verifyAdmin = (req, res, next) => {
//   verifyToken(req, res, () => {
//     if (req.user.role === 'admin') {
//       next();
//     } else {
//       return res.status(403).json({ success: false, message: "You are not authorized" });
//     }
//   });
// };


// import jwt from 'jsonwebtoken'

export const verifyToken = (req, res, next) => {
   const token = req.cookies.accessToken

   if (!token) {
      return res.status(401).json({ success: false, message: "You are not authorize!" })
   }

   // if token is exist then verify the token
   jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
      if (err) {
         return res.status(401).json({ success: false, message: "Token is invalid" })
      }

      req.user = user
      next()
   })
}


export const verifyUser = (req, res, next) => {
   verifyToken(req, res, next, () => {
      if (req.user.id === req.params.id || req.user.role === 'admin') {
         next()
      } else {
         return res.status(401).json({ success: false, message: "You are not authenticated" })
      }
   })
}


export const verifyAdmin = (req, res, next) => {
   verifyToken(req, res, next, () => {
      if (req.user.role === 'admin') {
         next()
      } else {
         return res.status(401).json({ success: false, message: "You are not authorize" })
      }
   })
} 