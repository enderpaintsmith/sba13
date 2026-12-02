import mongoose from 'mongoose';

// Define the structure and validation rules for a product
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        validate: {
            // Ensure the price is strictly greater than zero
            validator: function (value) {
                return value > 0;
            },
            message: 'Price must be greater than zero'
        }
    },
    category: {
        type: String,
        required: true
    },
    inStock: {
        type: Boolean,
        default: true
    },
    tags: {
        type: [String]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Compile the schema into a model for database operations.
const Product = mongoose.model('Product', productSchema);

export default Product;