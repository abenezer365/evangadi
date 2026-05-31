const mysql = require('mysql2');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cors());
app.use(express.static('../MysqlPractice'));

// Database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'myDataBasuser',
    password: 'password', 
    database: 'myDataBase'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err.message);
    return;
  }
  console.log('Connected to database');
});

// Create tables endpoint (Older version)
app.get('/install', (req, res) => {
    // SQL queries to create all 5 tables
    const createTablesQueries = [
      `CREATE TABLE IF NOT EXISTS products (
        product_id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price VARCHAR(255),
        description TEXT,
        image_url VARCHAR(255),
        release_date DATE,
        is_available BOOLEAN DEFAULT true
      )`,
      
      `CREATE TABLE IF NOT EXISTS categories (
        category_id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT
      )`,
      
      `CREATE TABLE IF NOT EXISTS product_categories (
        product_id INT,
        category_id INT,
        PRIMARY KEY (product_id, category_id),
        FOREIGN KEY (product_id) REFERENCES products(product_id),
        FOREIGN KEY (category_id) REFERENCES categories(category_id)
      )`,
      
      `CREATE TABLE IF NOT EXISTS specifications (
        spec_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT,
        name VARCHAR(255) NOT NULL,
        value VARCHAR(255) NOT NULL,
        FOREIGN KEY (product_id) REFERENCES products(product_id)
      )`,
      
      `CREATE TABLE IF NOT EXISTS colors (
        color_id INT AUTO_INCREMENT PRIMARY KEY,
        product_id INT,
        name VARCHAR(255) NOT NULL,
        hex_code VARCHAR(7) NOT NULL,
        FOREIGN KEY (product_id) REFERENCES products(product_id)
      )`
    ];
    createTablesQueries.forEach(function(tableCreator){
        db.query(tableCreator, (err)=>{
            if (err) throw err;
        })
      })
      res.send('Tables created successfully');
    });

// Add product endpoint with validation
app.post('/add-product', (req, res) => {
  const { name, price, description, image_url, release_date, is_available } = req.body;

  const query = `
    INSERT INTO products (name, price, description, image_url, release_date, is_available)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  
  db.query(query, 
    [
      name,
      price , // Handle empty price
      description || null, // Handle empty description
      image_url || null,  // Handle empty image_url
      release_date || null, // Handle empty date
      is_available === 'true' // Convert to boolean
    ], 
    (err, result) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).send('Error adding product to database');
      }
      res.send(`
        <h1>Product Added Successfully!</h1>
        <p>Name: ${name}</p>
        <p>Price: $${price}</p>
        <a href="/">Add another product</a> <br>
        <img src="${image_url}" width="300px" height="auto">
      `);
    }
  );
});

// Serve HTML form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});
app.get('/products', (req, res) => {
  const query = `
    SELECT products.product_id, 
           products.name AS product_name, 
           colors.name AS color_name
    FROM products 
    LEFT JOIN colors ON products.product_id = colors.product_id
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.log("Error during selection", err.message);
      return res.status(500).send("Error fetching product data.");
    }

    res.send(results); 
  });
});
app.get('/products-view', (req, res) => {
  let fullpath = path.join(__dirname, 'view.html')
  res.sendFile(fullpath)
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});