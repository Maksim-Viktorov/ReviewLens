import express, {Request, Response } from "express";
import mongoose from 'mongoose';
import Product from './product.model';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json()); 

const connectDb = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://SwengGroup16:Monday$1@reviewlenscluster.61w55.mongodb.net/Review-Lens?retryWrites=true&w=majority&appName=ReviewLensCluster",
      { serverSelectionTimeoutMS: 30000 }
    );
    console.log('connection succesful');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1); 
  }
}; 

connectDb();

//Get all products
app.get('/api/products', async (_:Request, res: Response) => {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

//Get a single product using ID
app.get('/api/product/:id', async (req: Request, res: Response) => {
        try {
            const {id} = req.params
            const product = await Product.findById(id);
            if (!product) {
                res.status(404).json({ message: 'Product not found' });
            }
            else
            res.status(200).json(product);
        } catch (error) {
            res.status(500).json({ message: (error as Error).message });
        }
    });  
 
// Add a new review
app.post('/api/product', async (req: Request, res: Response) => {
    try{
        const product = await Product.create(req.body);
        res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});
 
// update aspect of product (find with id)
app.put('/api/product/:id', async (req: Request, res: Response) => {
  try {
    const {id} = req.params
    const product = await Product.findByIdAndUpdate(id, req.body, {
  
    });
    if (!product) {
      res.status(404).json({ message: 'Review not found' });
    }
    else{
    const updatedProduct = await Product.findById(id);
    res.status(200).json(updatedProduct);
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// Delete a product
app.delete('/api/product/:id', async (req: Request, res: Response) => {
  try {
    const {id} = req.params
    const deleteProduct = await Product.findByIdAndDelete(id);

    if (!deleteProduct) {
      res.status(404).json({ message: 'Product not found' });
    }
    else
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
});

// Add multiple products
app.post('/api/products', async (req: Request, res: Response) => {
    try {
      const products = req.body; 
      const newProducts = await Product.insertMany(products);
      res.status(201).json(newProducts);
    } catch (error) {
      res.status(500).json({ message: (error as Error).message });
    }
  });

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});
 