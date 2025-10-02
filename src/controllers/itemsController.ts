// src/controllers/itemsController.ts
import { Request, Response } from "express";
import { Item } from "../models/item.js"; // ✅ add .js extension

let items: Item[] = [];
let nextId = 1;

export const getAllItems = (req: Request, res: Response) => {
  res.json({ success: true, data: items });
};

export const getItemById = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ success: false, message: "Item not found" });
  res.json({ success: true, data: item });
};

export const addItem = (req: Request, res: Response) => {
  const { name, quantity = 1, purchased = false } = req.body;
  if (!name) return res.status(400).json({ success: false, message: "Name is required" });

  const newItem: Item = { id: nextId++, name, quantity, purchased };
  items.push(newItem);
  res.status(201).json({ success: true, data: newItem });
};

export const updateItem = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const itemIndex = items.findIndex(i => i.id === id);

  if (itemIndex === -1) return res.status(404).json({ success: false, message: "Item not found" });

  const { name, quantity, purchased } = req.body;
  if (name !== undefined) items[itemIndex].name = name;
  if (quantity !== undefined) items[itemIndex].quantity = quantity;
  if (purchased !== undefined) items[itemIndex].purchased = purchased;

  res.json({ success: true, data: items[itemIndex] });
};

export const deleteItem = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const itemIndex = items.findIndex(i => i.id === id);

  if (itemIndex === -1) return res.status(404).json({ success: false, message: "Item not found" });

  items.splice(itemIndex, 1);
  res.status(204).send();
};
