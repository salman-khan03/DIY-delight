import { pool } from '../config/database.js'

export const getAllBuckets = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM custom_buckets ORDER BY created_at DESC')
    res.json(result.rows)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const getBucket = async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query('SELECT * FROM custom_buckets WHERE id = $1', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Bucket not found' })
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const createBucket = async (req, res) => {
  try {
    const { name, size, color, material, handle, lid, total_price } = req.body
    if (!name || !size || !color || !material || !handle || !lid || total_price == null) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    // Impossible combo: Rubber + Lock Lid (rubber doesn't hold a lock mechanism)
    if (material === 'Rubber' && lid === 'Lock Lid') {
      return res.status(400).json({ error: 'Rubber buckets cannot have a Lock Lid — rubber does not support locking mechanisms.' })
    }
    // Impossible combo: Small + Double Handle
    if (size === 'Small' && handle === 'Double') {
      return res.status(400).json({ error: 'Small buckets cannot have Double Handles — not enough rim space.' })
    }

    const result = await pool.query(
      `INSERT INTO custom_buckets (name, size, color, material, handle, lid, total_price)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [name, size, color, material, handle, lid, total_price]
    )
    res.status(201).json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const updateBucket = async (req, res) => {
  try {
    const { id } = req.params
    const { name, size, color, material, handle, lid, total_price } = req.body

    if (material === 'Rubber' && lid === 'Lock Lid') {
      return res.status(400).json({ error: 'Rubber buckets cannot have a Lock Lid.' })
    }
    if (size === 'Small' && handle === 'Double') {
      return res.status(400).json({ error: 'Small buckets cannot have Double Handles.' })
    }

    const result = await pool.query(
      `UPDATE custom_buckets SET name=$1, size=$2, color=$3, material=$4, handle=$5, lid=$6, total_price=$7
       WHERE id=$8 RETURNING *`,
      [name, size, color, material, handle, lid, total_price, id]
    )
    if (result.rows.length === 0) return res.status(404).json({ error: 'Bucket not found' })
    res.json(result.rows[0])
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export const deleteBucket = async (req, res) => {
  try {
    const { id } = req.params
    const result = await pool.query('DELETE FROM custom_buckets WHERE id=$1 RETURNING *', [id])
    if (result.rows.length === 0) return res.status(404).json({ error: 'Bucket not found' })
    res.json({ message: 'Bucket deleted', bucket: result.rows[0] })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
