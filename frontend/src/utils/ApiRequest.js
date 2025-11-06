// ✅ Automatically detect environment
const isProduction = process.env.NODE_ENV === "production";

// ✅ Choose backend based on environment
const host = isProduction
  ? "https://expence-tracker-y44k.onrender.com" // ✅ your live Render backend URL
  : "http://localhost:5000"; // Local backend

// ✅ Export API routes
export const setAvatarAPI = `${host}/api/auth/setAvatar`;
export const registerAPI = `${host}/api/auth/register`;
export const loginAPI = `${host}/api/auth/login`;

export const addTransaction = `${host}/api/v1/addTransaction`;
export const getTransactions = `${host}/api/v1/getTransaction`;
export const editTransactions = `${host}/api/v1/updateTransaction`;
export const deleteTransactions = `${host}/api/v1/deleteTransaction`;
