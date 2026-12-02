import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// POST /api/products
// Create a new product.
router.post('/', async (req, res) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json(product);

    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                error: error.message
            });
        }

        res.status(500).json({
            error: 'Failed to create product'
        });
    }
});

// GET /api/products
// Retrieve products with filtering, sorting, and pagination.
router.get('/', async (req, res) => {
    try {
        // Extract query parameters and set pagination defaults.
        const {
            category,
            minPrice,
            maxPrice,
            sortBy,
            page = 1,
            limit = 10
        } = req.query;

        // Create an empty filter object.
        const filter = {};

        // Filter products by category.
        if (category) {
            filter.category = category;
        }

        // Filter products by price range.
        if (minPrice !== undefined || maxPrice !== undefined) {
            filter.price = {};

            if (minPrice !== undefined) {
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice !== undefined) {
                filter.price.$lte = Number(maxPrice);
            }
        }

        // Configure price sorting.
        const sort = {};

        if (sortBy === 'price_asc') {
            sort.price = 1;
        } else if (sortBy === 'price_desc') {
            sort.price = -1;
        }

        // Convert pagination parameters into numbers.
        const pageNumber = Number(page);
        const limitNumber = Number(limit);

        // Validate pagination values.
        if (
            !Number.isInteger(pageNumber) ||
            !Number.isInteger(limitNumber) ||
            pageNumber < 1 ||
            limitNumber < 1
        ) {
            return res.status(400).json({
                error: 'Page and limit must be positive integers'
            });
        }

        // Calculate how many products to skip.
        const skip = (pageNumber - 1) * limitNumber;

        // Execute the query with all requested options.
        const products = await Product.find(filter)
            .sort(sort)
            .skip(skip)
            .limit(limitNumber);

        res.status(200).json(products);

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                error: 'Invalid filter value'
            });
        }

        res.status(500).json({
            error: 'Failed to retrieve products'
        });
    }
});

// GET /api/products/:id
// Retrieve a single product by its ID.
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                error: 'Invalid product ID'
            });
        }

        res.status(500).json({
            error: 'Failed to retrieve product'
        });
    }
});

// PUT /api/products/:id
// Update an existing product.
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        res.status(200).json(product);

    } catch (error) {
        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                error: error.message
            });
        }

        res.status(500).json({
            error: 'Failed to update product'
        });
    }
});

// DELETE /api/products/:id
// Delete an existing product.
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!product) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                error: 'Invalid product ID'
            });
        }

        res.status(500).json({
            error: 'Failed to delete product'
        });
    }
});

export default router;