import { supabase } from "../config/supabase";
import { validateCustomer } from "../validations/customer.validation";

export const registerCustomer = async (req, res) => {
  const errorMsg = validateCustomer(req.body);
  if (errorMsg) return res.status(400).json({ error: errorMsg });

  const { full_name, email, phone } = req.body;
  const existing = await supabase.from("customers").select("*").eq("email", email);
  if(existing.data.length > 0)
    return res.status(409).json({error: "Email already registered" });
  const {data, error } = await supabase
  .from("customers")
  .insert([{ full_name, email, phone}])
  .select();

  if(error) return res.status(500).json({ error: error.message });
  res.status(201).json(data[0]);

};

export const deleteCustomer = async (req, res) => {
    const { customerId } = req.params;
    const {data, error } = await supabase.from("customer")
    .delete()
    .eq("id", customerId);

    if(error) return res.status(500).json({ error: error.message });
    if( data.length === 0) return res.status(404).json({ error: "Customer not found" });

    res.json({ message: "Customer deleted with cascade orders" });
};
