const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

async function connectDB() {
    try {
        await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 });
        console.log("Connected to MongoDB");
    } catch (err) {
        console.log("MongoDB connection failed, retrying in 5s:", err.message);
        setTimeout(connectDB, 5000);
    }
}

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Listening on ${PORT}`);
});

if (MONGO_URI) {
    connectDB();
} else {
    console.log("MONGO_URI is not set, running without a database");
}
