//require('dotenv').config(); // This must be at the top
/*require('dotenv').config({ path: __dirname + '/.env' });

const mysql = require('mysql2');

// 👇 Optional debug logs
console.log("🔍 DB_USER =", process.env.DB_USER || '[empty]');
console.log("🔍 DB_PASSWORD =", process.env.DB_PASSWORD || '[empty]');
console.log("🔍 DB_NAME =", process.env.DB_NAME || '[empty]');

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});*/



// ✅ Load environment variables from .env
require('dotenv').config({ path: __dirname + '/.env' });

const mysql = require('mysql2');

// ✅ Optional debug logs
console.log("🔍 DB_USER =", process.env.DB_USER || '[empty]');
console.log("🔍 DB_PASSWORD =", process.env.DB_PASSWORD || '[empty]');
console.log("🔍 DB_NAME =", process.env.DB_NAME || '[empty]');

// ✅ Create MySQL connection
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// ✅ Connect and check for errors
connection.connect((err) => {
  if (err) {
    console.error('❌ MySQL connection failed:', err.message);
    process.exit(1); // Stop the app if DB is not connected
  }
  console.log('✅ MySQL connected!');
});

// ✅ Export the connection so it can be used in server.js
module.exports = connection;

