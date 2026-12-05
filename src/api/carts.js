import api from "./client";

export async function getActiveCarts() {
  const { data } = await api.get("/carts");
  return data;
}
