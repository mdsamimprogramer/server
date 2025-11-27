const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ObjectId, ServerApiVersion } = require("mongodb");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB URI
const uri =
  "mongodb+srv://next_js:zE2H9wqZ0lR2y7mR@cluster0.qzimykk.mongodb.net/?appName=Cluster0";

// Create MongoClient
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("next_js");
    const productsCollection = db.collection("products");

    // ===== Routes =====

    app.get("/", (req, res) => {
      res.send("Hello World!");
    });

    // Get all products
    app.get("/products", async (req, res) => {
      const products = await productsCollection.find({}).toArray();
      res.json(products);
    });

    // Get product by ID
    app.get("/products/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const product = await productsCollection.findOne({
          _id: new ObjectId(id),
        });
        res.json(product);
      } catch (err) {
        res.status(400).json({ error: "Invalid product ID" });
      }
    });

    // Add a new product
    app.post("/products", async (req, res) => {
      const product = req.body;
      const result = await productsCollection.insertOne(product);
      res.json(result);
    });

    // Delete a product
    app.delete("/products/:id", async (req, res) => {
      const { id } = req.params;
      try {
        const result = await productsCollection.deleteOne({
          _id: new ObjectId(id),
        });
        res.json(result);
      } catch (err) {
        res.status(400).json({ error: "Invalid product ID" });
      }
    });

    // Start server
    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (err) {
    console.error(err);
  }
}

run().catch(console.dir);
