import axios from "axios";

const baseURL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

// Submit a product/general enquiry to the backend.
export async function submitEnquiry(payload) {
  const { data } = await api.post("/enquiries", payload);
  return data;
}
