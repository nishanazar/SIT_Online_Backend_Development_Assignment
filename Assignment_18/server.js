require("dotenv").config();
const express = require("express");
const { sequelize, Category,Product } = require("./models");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Inventory API is running" });
});

app.post("/categories", async (req, res) => {
  try {
    const { name } = req.body || {};
    const category = await Category.create({ name });
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.errors?.[0]?.message || error.message });
  }
});

app.get("/categories", async (req, res) => {
  try {
    const categories = await Category.findAll({ order: [["id", "ASC"]] });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.post("/products", async (req, res) => {
  try {
    const { name, price, quantity, categoryId } = req.body || {};

    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(400).json({ message: "Valid categoryId is required" });
    }

    const product = await Product.create({ name, price, quantity, categoryId });
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.errors?.[0]?.message || error.message });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await Product.findAll({
      include: { model: Category, as: "category" },
      order: [["id", "ASC"]],
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, {
      include: { model: Category, as: "category" },
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const { name, price, quantity, categoryId } = req.body || {};

    if (categoryId !== undefined) {
      const category = await Category.findByPk(categoryId);
      if (!category) {
        return res.status(400).json({ message: "Valid categoryId is required" });
      }
    }

    await product.update({ name, price, quantity, categoryId });
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.errors?.[0]?.message || error.message });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    await product.destroy();
    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL connected successfully!");
    await sequelize.sync();
    console.log("Database tables synchronized!");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Database Error:", error.message);
  }
}

startServer();