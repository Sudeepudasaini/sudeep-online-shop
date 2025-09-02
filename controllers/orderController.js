


// //place Order COD: /api/order/cod

// import Order from "../models/Order.js";
// import Product from "../models/Product.js";

// export const placeOrderCOD = async (req, res)=>{
//     try {
//         const {userId, items,address} =req.body;
//         if(!address || items.length === 0){
//             return res.json({succes: false, message: "Invalid data"})

//         }
// //Calculate Amount Using Items
// // let amount= await items.reduce(async(ActiveXObject, item)=>{
// //     const product = await Product.findById(item.product);
// //     return (await acc) + product.offerPrice * item.quantity;

// // },0);

// let amount = 0;
// for (const item of items) {
//     const product = await Product.findById(item.product);
//     amount += product.offerPrice * item.quantity;
// }
// //Add Tax Charge (2%)
// amount += Math.floor(amount * 0.02);
// await Order.create({
//     userId,
//     items,
//     amount,
//     address,
//     paymentType: "COD",
// });
// return res.json({success:true,message: "Order Placed Successfully"})


//     } catch (error) {
//         return res.json({success: false, message: error.message});
//     }
// }

// //Get Orders by User ID : /api/order/user
// export const getUserOrders = async (req,res)=>
// {
//     try {
//         // const {userId} = req.body;
//         const userId = req.userId;
//         const orders = await Order.find({
//             userId,
//             $or: [{paymentType:"COD"}, {isPaid: true} ]
//         }).populate("items.product address").sort({createdAt: -1});
//         res.json({success: true, orders});
//     } catch (error) {
//         return res.json({success: false, message: error.message});

//     }
// }
// // Get All Orders (for seller / admin) : /api/order/seller
// export const getAllOrders = async (req,res)=>
//     {
//         try {
//             const orders = await Order.find({
               
//                 $or: [{paymentType:"COD"}, {isPaid: true} ]
//             }).populate("items.product address").sort({createdAt: -1});
//             res.json({success: true, orders})
//         } catch (error) {
//             return res.json({success: false, message: error.message});
    
//         }
//     }

// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import User from "../models/User.js";

// // =============================
// // 1. Place Order (Cash On Delivery)
// // =============================
// export const placeOrderCOD = async (req, res) => {
//   try {
//     const { userId, items, address } = req.body;

//     if (!address || items.length === 0) {
//       return res.json({ success: false, message: "Invalid data" });
//     }

//     // Calculate total amount
//     let amount = 0;
//     for (const item of items) {
//       const product = await Product.findById(item.product);
//       if (!product) {
//         return res.json({ success: false, message: "Product not found" });
//       }
//       amount += product.offerPrice * item.quantity;
//     }

//     // Add 2% tax
//     amount += Math.floor(amount * 0.02);

//     // Create Order
//     const order = await Order.create({
//       userId,
//       items,
//       amount,
//       address,
//       paymentType: "COD",
//     });

//     // Update User's Purchased Products
//     await User.findByIdAndUpdate(userId, {
//       $addToSet: {
//         purchasedProducts: {
//           $each: items.map((item) => item.product),
//         },
//       },
//     });

//     return res.json({ success: true, message: "Order Placed Successfully" });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// // =============================
// // 2. Get Orders by User ID
// // =============================
// export const getUserOrders = async (req, res) => {
//   try {
//     const userId = req.userId;

//     const orders = await Order.find({
//       userId,
//       $or: [{ paymentType: "COD" }, { isPaid: true }],
//     })
//       .populate("items.product address")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, orders });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// // =============================
// // 3. Get All Orders (Admin / Seller)
// // =============================
// export const getAllOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       $or: [{ paymentType: "COD" }, { isPaid: true }],
//     })
//       .populate("items.product address")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, orders });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import User from "../models/User.js";

// export const placeOrderCOD = async (req, res) => {
//   try {
//     const { userId, items, address } = req.body;

//     if (!address || items.length === 0) {
//       return res.json({ success: false, message: "Invalid data" });
//     }

//     let amount = 0;
//     for (const item of items) {
//       const product = await Product.findById(item.product);
//       if (!product) {
//         return res.json({ success: false, message: "Product not found" });
//       }
//       amount += product.offerPrice * item.quantity;
//     }

//     amount += Math.floor(amount * 0.02);

//     const order = await Order.create({
//       userId,
//       items,
//       amount,
//       address,
//       paymentType: "COD",
//     });

//     await User.findByIdAndUpdate(userId, {
//       $addToSet: {
//         purchasedProducts: {
//           $each: items.map((item) => item.product),
//         },
//       },
//     });

//     return res.json({ success: true, message: "Order Placed Successfully" });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// export const getUserOrders = async (req, res) => {
//   try {
//     const userId = req.userId;

//     const orders = await Order.find({
//       userId,
//       $or: [{ paymentType: "COD" }, { isPaid: true }],
//     })
//       .populate("items.product address")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, orders });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// export const getAllOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       $or: [{ paymentType: "COD" }, { isPaid: true }],
//     })
//       .populate("items.product address")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, orders });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// import Order from "../models/Order.js";
// import Product from "../models/Product.js";
// import User from "../models/User.js";

// export const placeOrderCOD = async (req, res) => {
//   try {
//     const { userId, items, address } = req.body;

//     if (!address || items.length === 0) {
//       return res.json({ success: false, message: "Invalid data" });
//     }

//     let amount = 0;
//     for (const item of items) {
//       const product = await Product.findById(item.product);
//       if (!product) {
//         return res.json({ success: false, message: "Product not found" });
//       }
//       amount += product.offerPrice * item.quantity;
//     }

//     amount += Math.floor(amount * 0.02);

//     const order = await Order.create({
//       userId,
//       items,
//       amount,
//       address,
//       paymentType: "COD",
//     });

//     await User.findByIdAndUpdate(userId, {
//       $addToSet: {
//         purchasedProducts: {
//           $each: items.map((item) => item.product),
//         },
//       },
//     });

//     return res.json({ success: true, message: "Order Placed Successfully" });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// export const getUserOrders = async (req, res) => {
//   try {
//     const userId = req.userId;

//     const orders = await Order.find({
//       userId,
//       $or: [{ paymentType: "COD" }, { isPaid: true }],
//     })
//       .populate("items.product address")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, orders });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// export const getAllOrders = async (req, res) => {
//   try {
//     const orders = await Order.find({
//       $or: [{ paymentType: "COD" }, { isPaid: true }],
//     })
//       .populate("items.product address")
//       .sort({ createdAt: -1 });

//     res.json({ success: true, orders });
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

import Order from "../models/Order.js";
import Product from "../models/Product.js";
import User from "../models/User.js";

export const placeOrderCOD = async (req, res) => {
  try {
    const { userId, items, address } = req.body;
    
    if (!address || items.length === 0) {
      return res.json({ success: false, message: "Invalid data" });
    }

    let amount = 0;
    const productIds = [];
    
    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.json({ success: false, message: "Product not found" });
      }
      amount += product.offerPrice * item.quantity;
      productIds.push(item.product); // Store product IDs
    }

    amount += Math.floor(amount * 0.02);

    const order = await Order.create({
      userId,
      items,
      amount,
      address,
      paymentType: "COD",
    });

    // Update user's purchased products
    await User.findByIdAndUpdate(userId, {
      $addToSet: {
        purchasedProducts: { $each: productIds }
      }
    });

    return res.json({ success: true, message: "Order Placed Successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const placeOrderStripe = async (req, res) => {
  // Stripe payment logic can go here
  res.json({ success: false, message: "placeOrderStripe not yet implemented" });
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.userId;

    const orders = await Order.find({
      userId,
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [{ paymentType: "COD" }, { isPaid: true }],
    })
      .populate("items.product address")
      .sort({ createdAt: -1 });

    res.json({ success: true, orders });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
