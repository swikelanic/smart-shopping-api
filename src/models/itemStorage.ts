import fs from "fs";
import path from "path";
import { Item } from "./item.js";

const DATA_FILE = path.resolve("./data.json");

export function readItems(): Item[] {
  if (!fs.existsSync(DATA_FILE)) return [];
  const json = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(json) as Item[];
}

export function writeItems(items: Item[]): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}
