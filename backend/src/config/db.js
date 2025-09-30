import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Mongobd connected successfully");
    } catch (error) {
        console.log("Error connecting to mongobd  ",error);
        process.exit(1);
    }
}