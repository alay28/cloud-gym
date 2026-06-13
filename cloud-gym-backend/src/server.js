import app from "./app.js";
import "dotenv/config";
const PORT = process.env.PORT || 3000;
console.log("DB URL raw:", process.env.DATABASE_URL);
console.log("Type:", typeof process.env.DATABASE_URL);
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});