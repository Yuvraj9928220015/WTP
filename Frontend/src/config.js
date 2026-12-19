// Sab files isi se URL lengi. Live pe jaate waqt sirf .env change karna hai.
export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:7040"
).replace(/\/$/, "");

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "http://localhost:5173"
).replace(/\/$/, "");