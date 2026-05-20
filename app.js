const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

let items = [
  { id: 1, name: "Laptop", description: "Ultrabook ligero", price: 1200 },
  { id: 2, name: "Mouse", description: "Mouse inalámbrico", price: 25 }
];

const getNextId = () => (items.length ? Math.max(...items.map(item => item.id)) + 1 : 1);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/items", (req, res) => {
  res.json(items);
});

app.get("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = items.find(item => item.id === id);

  if (!item) {
    return res.status(404).json({ message: "Item no encontrado" });
  }

  res.json(item);
});

app.post("/items", (req, res) => {
  const { name, description, price } = req.body;

  if (!name || !description || price == null) {
    return res.status(400).json({ message: "Faltan datos obligatorios: name, description, price" });
  }

  const newItem = {
    id: getNextId(),
    name,
    description,
    price: Number(price)
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

app.put("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, description, price } = req.body;
  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item no encontrado" });
  }

  const updatedItem = {
    ...items[index],
    name: name ?? items[index].name,
    description: description ?? items[index].description,
    price: price != null ? Number(price) : items[index].price
  };

  items[index] = updatedItem;
  res.json(updatedItem);
});

app.delete("/items/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = items.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Item no encontrado" });
  }

  const deletedItem = items.splice(index, 1)[0];
  res.json({ message: "Item eliminado", item: deletedItem });
});

app.use((req, res) => {
  res.status(404).json({ message: "Ruta no encontrada" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});