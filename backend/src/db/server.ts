import express from "express";
import mongoose from "mongoose";
import productRoutes from "./routes/product.routes";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// Connecting to SWENG cluster
const connectDb = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://tobinfi:Steinbeck1359%3F@practicedb.zz9n7.mongodb.net/Node-API?retryWrites=true&w=majority&appName=PracticeDB",
      { serverSelectionTimeoutMS: 30000 }
    );
    console.log("Connection succesful");
  } catch (error) {
    console.error("Error connecting to cluster:", error);
    process.exit(1);
  }
};

connectDb();

// Use product routes
app.use("/api/products", productRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
