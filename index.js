require("dotenv").config();

const dbHost = process.env.DB_HOST || "localhost";
const dbUser = process.env.DB_USER || "root";
const dbPass = process.env.DB_PASSWORD;

console.log(`Connecting to ${dbHost} as ${dbUser}...`);
