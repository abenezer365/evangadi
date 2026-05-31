const mysql = require('mysql2');
const express = require('express');
// const bodyParser = require('body-parser'); //Older
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.static(path.join(__dirname)))

app.use(express.json());

//Parse the request sent to the server before reaching the server
app.use(express.urlencoded({extended : true}))

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root', 
    database: 'db'
});
db.connect(err => {
    if (err) {
      console.error('Database connection failed:', err.message);
      return;
    }
    console.log('Connected to database');
  });
app.get("/",  (req, res) =>{
  res.sendFile(path.join(__dirname, 'index.html'))
})


app.get('/install', (req, res) => {
    // SQL queries to create all 5 tables
    const createTablesQueries = [
      `CREATE TABLE IF NOT EXISTS Products (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_url VARCHAR(255),
        product_name VARCHAR(255)
      )`,
      
      `CREATE TABLE IF NOT EXISTS ProductDescription (
        Description_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT,
        brief_description VARCHAR(255),
        description VARCHAR(255),
        FOREIGN KEY (product_id) REFERENCES Products(product_id)
      )`,
      
      `CREATE TABLE IF NOT EXISTS ProductPrice (
        Price_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT,
        starting_price VARCHAR(255),
        price_range VARCHAR(255),
        FOREIGN KEY (product_id) REFERENCES Products(product_id)
      )`,
      
      `CREATE TABLE IF NOT EXISTS User (
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255),
        password VARCHAR(255) NOT NULL
      )`,
      
      `CREATE TABLE IF NOT EXISTS Orders (
        order_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT,
        user_id INT,
        FOREIGN KEY (product_id) REFERENCES Products(product_id),
        FOREIGN KEY (user_id) REFERENCES User(user_id)
      )`
    ];
    
    createTablesQueries.forEach((tableCreator)=>{
        db.query(tableCreator, (err)=>{
            if (err) console.log("Error occured during table creation:", err.message)
        })
      })
      res.send('Tables created successfully, <a href="/">Go home</a>');
});

app.get("/install-product", (req, res) => {
      db.query(`CREATE TABLE IF NOT EXISTS Product (
         product_id INT AUTO_INCREMENT PRIMARY KEY,
        product_name VARCHAR(256),
        description VARCHAR(256),
        price VARCHAR(256),
        plan VARCHAR(256),
        destination VARCHAR(256),
        image_url VARCHAR(256)
      )`, (err) => {
        if (err) {
          console.log("Error occurred during table creation:", err.message);
          return res.status(500).send("Failed to create Product table.");
        }
        res.send('Product Table created successfully, <a href="/">Go home</a>');
      });
});
app.post("/add-product", (req, res) => {
  // console.log(req.body);
  const { name, price, description, plan, destination,image_url } = req.body;

  const query = `
    INSERT INTO Product (product_name, price, description, plan , destination, image_url)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(query, [name, price, description, plan, destination,  image_url], (err, result) => {
    if (err) {
      console.error("Error inserting product:", err.message);
      return res.status(500).send("Failed to insert product.");
    }
    res.send("Product added successfully.");
  });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });