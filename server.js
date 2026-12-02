import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/connection.js';
import productRoutes from './routes/productRoutes.js';

// Load environment variables.
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;


// Parse incoming JSON request bodies.
app.use(express.json());
// Mount the product router.
app.use('/api/products', productRoutes);
// Connect to MongoDB before starting the server.
await connectDB();

// Temporary endpoint for testing.
app.get('/', (req, res) => {
    res.json({ message: 'Product API is running' });
});

// Start the Express server.
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});