import axios from "axios";
import type { User, Transaction, GraphResponse } from "./types";

const BASE = import.meta.env.VITE_API_URL ?? "http://localhost:5000";

/* ============ USERS (Paginated) ============ */
export async function fetchUsers(limit = 200, skip = 0): Promise<User[]> {
  const res = await axios.get<User[]>(`${BASE}/users`, {
    params: { limit, skip },
  });
  return res.data;
}

/* ============ TRANSACTIONS (Paginated) ============ */
export async function fetchTransactions(
  limit = 200,
  skip = 0
): Promise<Transaction[]> {
  const res = await axios.get<Transaction[]>(`${BASE}/transactions`, {
    params: { limit, skip },
  });
  return res.data;
}

/* OPTIONAL — useful for UI badge/count display */
export async function fetchTransactionCount(): Promise<number> {
  const res = await axios.get<{ count: number }>(`${BASE}/transactions/count`);
  return res.data.count;
}

export async function fetchUserCount(): Promise<number> {
  const res = await axios.get<{ count: number }>(`${BASE}/users/count`);
  return res.data.count;
}

/* ============ GRAPH FOR USER / TRANSACTION ============ */
export async function fetchUserGraph(id: string): Promise<GraphResponse> {
  const res = await axios.get<GraphResponse>(
    `${BASE}/relationships/user/${encodeURIComponent(id)}`
  );
  return res.data;
}

export async function fetchTransactionGraph(
  id: string
): Promise<GraphResponse> {
  const res = await axios.get<GraphResponse>(
    `${BASE}/relationships/transaction/${encodeURIComponent(id)}`
  );
  return res.data;
}

/* ============ GRAPH EXPANSION (NEIGHBORHOOD) ============ */
export async function fetchNodeNeighborhood(
  nodeId: string,
  limit = 500
): Promise<GraphResponse> {
  const res = await axios.get<GraphResponse>(
    `${BASE}/relationships/node/${encodeURIComponent(nodeId)}/neighbors`,
    { params: { limit } }
  );
  return res.data;
}

/* ============ EXPORT (Optional) ============ */
export async function exportAllTransactions() {
  const res = await fetch(`${BASE}/transactions/export`);
  if (!res.ok) throw new Error("Failed to export transactions");
  return res.blob();
}
