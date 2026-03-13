import { Request, Response } from "express";
import { ShoppingItem } from "../models/ShoppingItem";

export const getItems = async (_: Request, res: Response) => {
  try {
    const items = await ShoppingItem.find();
    res.json(items);
  } catch {
    res.status(500).json({ error: "Erro ao buscar produtos" });
  }
};

export const createItem = async (req: Request, res: Response) => {
  try {
    const { name, price } = req.body;

    if (!name || !price) {
      return res.status(400).json({ error: "Nome e preço obrigatórios" });
    }

    const item = await ShoppingItem.create({ name, price });

    res.status(201).json(item);
  } catch {
    res.status(500).json({ error: "Erro ao criar produto" });
  }
};

export const updateItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, price } = req.body;

    const item = await ShoppingItem.findByIdAndUpdate(
      id,
      { name, price },
      { new: true }
    );

    res.json(item);
  } catch {
    res.status(500).json({ error: "Erro ao atualizar produto" });
  }
};

export const deleteItem = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await ShoppingItem.findByIdAndDelete(id);

    res.status(204).send();
  } catch {
    res.status(500).json({ error: "Erro ao excluir produto" });
  }
};