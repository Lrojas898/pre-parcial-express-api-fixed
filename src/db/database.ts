// src/config/database.ts
import mongoose from "mongoose";

const connectDB = async (): Promise<void> => {
    try {
        const mongoUser = process.env.MONGO_USER || "admin";
        const mongoPassword = process.env.MONGO_PASSWORD || "admin123";
        const mongoHost = process.env.MONGO_HOST || "localhost";
        const mongoPort = process.env.MONGO_PORT || "27018";
        const mongoDatabase = process.env.MONGO_DATABASE || "db_example";

        const connectionString = `mongodb://${mongoUser}:${mongoPassword}@${mongoHost}:${mongoPort}/${mongoDatabase}?authSource=admin`;

        const conn = await mongoose.connect(connectionString);

        console.log(`MongoDB conectado: ${conn.connection.host}:${mongoPort}/${mongoDatabase}`);
    } catch (error) {
        console.error("Error conectando a MongoDB:", error);
        process.exit(1);
    }
};

export default connectDB;