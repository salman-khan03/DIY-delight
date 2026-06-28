import 'dotenv/config'
import { pool } from './database.js'

const createTables = async () => {
  try {
    await pool.query(`
      DROP TABLE IF EXISTS custom_buckets;

      CREATE TABLE custom_buckets (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        size VARCHAR(20) NOT NULL,
        color VARCHAR(30) NOT NULL,
        material VARCHAR(30) NOT NULL,
        handle VARCHAR(30) NOT NULL,
        lid VARCHAR(30) NOT NULL,
        total_price DECIMAL(10,2) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW()
      );

      INSERT INTO custom_buckets (name, size, color, material, handle, lid, total_price) VALUES
        ('My Workshop Bucket', 'Large', 'Red', 'Metal', 'Double', 'Snap Lid', 64.99),
        ('Garage Organizer', 'Medium', 'Black', 'Plastic', 'Single', 'No Lid', 29.99),
        ('Tool Collector', 'Small', 'Blue', 'Rubber', 'Rope', 'Lock Lid', 34.99);
    `)
    console.log('Tables created and seeded successfully!')
  } catch (err) {
    console.error('Error creating tables:', err)
  } finally {
    pool.end()
  }
}

createTables()
