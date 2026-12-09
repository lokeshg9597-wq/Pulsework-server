const mongoose = require('mongoose');

const connectDb = async () => {
    const mongoUrl = process.env.MONGO_URL || process.env.MONGO_URI;
    if (!mongoUrl) {
        console.error('MONGO_URL is missing from server/.env');
        process.exit(1);
    }

    try {
        await mongoose.connect(mongoUrl);
        console.log("MongoDB connected");
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

module.exports = connectDb;
