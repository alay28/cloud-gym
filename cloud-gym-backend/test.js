import pkg from "pg";
const { Client } = pkg;

const client = new Client({
  user: "postgres",
  host: "localhost",
  database: "cloud_gymv1",
  password: "Admin@123",
  port: 5432,
});

await client.connect();
console.log("Connected!");
await client.end();