const sequelize = require("../config/database");
const Category = require("./Category");
const Product = require("./Product");

Category.hasMany(Product, {
  foreignKey: { name: "categoryId", allowNull: false },
  as: "products",
  onDelete: "RESTRICT",
});

Product.belongsTo(Category, {
  foreignKey: { name: "categoryId", allowNull: false },
  as: "category",
});

module.exports = { sequelize, Category, Product };