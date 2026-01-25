import supabase from "../supabase.js";
import { validateOrder } from "../validations/order.validation.js";

export const addOrder = async (req, res) => {
  const errorMsg = validateOrder(req.body);
  if (errorMsg) return res.status(400).json({ error: errorMsg });

  const { product_name, quantity, price, customerId } = req.body;

  const customerExists = await supabase
    .from("customers")
    .select("id")
    .eq("id", customerId)
    .single();

  if (!customerExists.data)
    return res.status(404).json({ error: "Customer not found" });

  const { data, error } = await supabase
    .from("orders")
    .insert([{ product_name, quantity, price, customer_id: customerId }])
    .select();

  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);
};

export const getOrders = async (req, res) => {
  const { customerId } = req.params;

  const customerExists = await supabase
    .from("customers")
    .select("id")
    .eq("id", customerId)
    .single();

  if (!customerExists.data)
    return res.status(404).json({ error: "Customer not found" });

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("customer_id", customerId);

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

export const updateOrder = async (req, res) => {
  const { orderId } = req.params;
  const updates = req.body;

  const exists = await supabase
    .from("orders")
    .select("id")
    .eq("id", orderId)
    .single();

  if (!exists.data)
    return res.status(404).json({ error: "Order not found" });

  const { data, error } = await supabase
    .from("orders")
    .update(updates)
    .eq("id", orderId)
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.json(data[0]);
};

export const deleteOrder = async (req, res) => {
  const { orderId } = req.params;

  const { data, error } = await supabase
    .from("orders")
    .delete()
    .eq("id", orderId);

  if (error) return res.status(500).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: "Order not found" });

  res.json({ message: "Order deleted" });
};
