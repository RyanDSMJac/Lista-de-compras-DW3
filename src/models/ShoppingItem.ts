import mongoose from "mongoose";

const ShoppingItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  }
});

export const ShoppingItem = mongoose.model(
  "shoppingitems",
  ShoppingItemSchema
);