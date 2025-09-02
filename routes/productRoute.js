// import express from 'express';
// import { upload } from '../configs/multer.js';
// import authSeller from '../middleware/authSeller.js';
// import { addProduct, changeStock, productById, productList } from '../controllers/productController.js';

// const productRouter = express.Router();

// productRouter.post('/add', upload.array(["images"]),authSeller,addProduct);
// productRouter.get('/list', productList)
// productRouter.get('/id', productById)
// productRouter.post('/stock', authSeller, changeStock)


// export default productRouter;


// routes/productRoute.js
import express from 'express';
import { upload } from '../configs/multer.js';
import authSeller from '../middleware/authSeller.js';
import {
  addProduct,
  changeStock,
  productById,
  productList,
  getTopRatedProducts // ✅ import the new controller
} from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.post('/add', upload.array(["images"]), authSeller, addProduct);
productRouter.get('/list', productList);
productRouter.get('/id', productById);
productRouter.post('/stock', authSeller, changeStock);

// ✅ New route for top 4 rated products
productRouter.get('/top', getTopRatedProducts);

export default productRouter;
