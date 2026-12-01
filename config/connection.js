import mongoose from 'mongoose';

// Establish a connection to MongoDB Atlas.
async function connectDB() {
    try {
        // Retrieve the connection string from our environment variables.
        await mongoose.connect(process.env.MONGO_URI);

        console.log('MongoDB connected successfully');

    } catch (error) {
        console.error('MongoDB connection failed:', error.message);

        // Stop the application if the database connection fails.
        process.exit(1);
    }
}

export default connectDB;