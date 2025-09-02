// // import express from 'express';
// // import { isAuth, login, logout, register } from '../controllers/userController.js';
// // import authUser from '../middleware/authUser.js';
// // const userRouter= express.Router();

// // userRouter.post('/register', register)
// // userRouter.post('/login', login)
// // userRouter.get('/is-auth', authUser, isAuth)
// // userRouter.get('/logout', authUser, logout)

// // export default userRouter

// import express from 'express';
// import { isAuth, login, logout, register } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';
// import User from '../models/User.js'; // ✅ Import User model

// const userRouter = express.Router();

// // Existing routes
// userRouter.post('/register', register);
// userRouter.post('/login', login);
// userRouter.get('/is-auth', authUser, isAuth);
// userRouter.get('/logout', authUser, logout);

// // =============================
// // 3. Create API for Recommendations (routes/user.js)
// // =============================
// userRouter.get('/recommendations', authUser, async (req, res) => {
//   try {
//     const user = await User.findById(req.userId).populate('purchasedProducts');
//     if (!user || !user.purchasedProducts.length) {
//       return res.json({ success: true, products: [] });
//     }

//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });

// export default userRouter;

// routes/user.js
// routes/user.js
// import express from 'express';
// import { isAuth, login, logout, register } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';
// import User from '../models/User.js'; // ✅ Import User model
// import { getPurchasedProducts } from '../controllers/userController.js';

// const userRouter = express.Router();

// // =============================
// // 1. Auth Routes
// // =============================
// userRouter.post('/register', register);
// userRouter.post('/login', login);
// userRouter.get('/is-auth', authUser, isAuth);
// userRouter.get('/logout', authUser, logout);

// // =============================
// // 2. Recommendation API
// // =============================
// userRouter.get('/recommendations', authUser, async (req, res) => {
//   try {
//     const user = await User.findById(req.userId).populate('purchasedProducts');
//     if (!user || !user.purchasedProducts.length) {
//       return res.json({ success: true, products: [] });
//     }

//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });

// export default userRouter;

// import express from 'express';
// import {
//   isAuth,
//   login,
//   logout,
//   register,
//   getPurchasedProducts // ✅ NEW: Import controller for recommendations
// } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';

// const userRouter = express.Router();

// // =============================
// // 1. Auth Routes
// // =============================
// userRouter.post('/register', register);              // Register a new user
// userRouter.post('/login', login);                    // Login a user
// userRouter.get('/is-auth', authUser, isAuth);        // Check if user is logged in
// userRouter.get('/logout', authUser, logout);         // Logout user

// // =============================
// // 2. Recommendation API (based on real order history)
// // =============================
// userRouter.get('/recommendations', authUser, getPurchasedProducts); // ✅ Updated

// export default userRouter;

// import express from 'express';
// import {
//   isAuth,
//   login,
//   logout,
//   register,
//   getPurchasedProducts
// } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';

// const userRouter = express.Router();

// userRouter.post('/register', register);
// userRouter.post('/login', login);
// userRouter.get('/is-auth', authUser, isAuth);
// userRouter.get('/logout', authUser, logout);

// userRouter.get('/purchased-products', authUser, async (req, res) => {
//   try {
//     const user = await User.findById(req.user.id).populate('purchasedProducts');
//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// });

// export default userRouter;
import express from 'express';
import { 
  isAuth, 
  login, 
  logout, 
  register,
  getPurchasedProducts 
} from '../controllers/userController.js';
import authUser from '../middleware/authUser.js';

const userRouter = express.Router();

userRouter.post('/register', register);
userRouter.post('/login', login);
userRouter.get('/is-auth', authUser, isAuth);
userRouter.get('/logout', authUser, logout);
userRouter.get('/purchased-products', authUser, getPurchasedProducts);

export default userRouter;