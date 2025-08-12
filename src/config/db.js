const mysql = require('mysql2');


const db = mysql.createConnection({
  host: "localhost",       
  user: "root",            
  password: "",            
  database: "express-mysql" 
});

// Cek koneksi
db.connect((err) => {
  if (err) {
    console.error("Koneksi ke MySQL gagal: ", err);
    return;
  }
  console.log("Terhubung ke MySQL!");
});

module.exports = db;
