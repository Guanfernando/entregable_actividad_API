const axios = require("axios");

const api = axios.create({
  baseURL: "http://localhost:3000",
  timeout: 5000,
  headers: { "Content-Type": "application/json" }
});

async function runClient() {
  try {
    const response = await api.get("/items");
    console.log("Items existentes:", response.data);
  } catch (error) {
    if (error.response) {
      console.error("Error de API:", error.response.status, error.response.data);
    } else {
      console.error("Error del cliente:", error.message);
    }
  }
}

runClient();
