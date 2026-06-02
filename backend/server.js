// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import { connectDB } from './config/db.js';
// import authRoutes from './routes/authRoutes.js';
// import productsRoutes from './routes/productsRoutes.js';

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use("/api/auth", authRoutes);
// app.use("/api/products", productsRoutes);


// app.use(express.urlencoded({extended: true}));

// const PORT = process.env.PORT || 5000;



// // Middleware
// app.use(cors({
//   origin: `http://localhost:5173`, // Change this to your frontend URL
//   credentials: true
// }));
//   app.use(express.json());
 



// // Routes
// app.get('/', (req, res) => {
//   res.send('Api is running...');
// });

// // Connect to MongoDB
// connectDB();

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// Add these missing imports:
import addressRoutes from './routes/address.js';
import cartRoutes from './routes/cart.js';
import orderRoutes from './routes/order.js';
// 1. Initialize dotenv immediately after importing it
dotenv.config(); 

// 2. NOW import your database and routes
import { connectDB } from './config/db.js'; 
import authRoutes from './routes/authRoutes.js';
import productsRoutes from './routes/productsRoutes.js';

const app = express();

// Middleware (Keep this clean block and remove duplicate express.json / cors calls)
app.use(cors({
  origin: `http://localhost:5173`, 
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productsRoutes);
// Add these missing route mountings:
app.use("/api/address", addressRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/order", orderRoutes);

app.get('/', (req, res) => {
  res.send('Api is running...');
});

// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});