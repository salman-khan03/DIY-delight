import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllBuckets, deleteBucket } from '../services/BucketsAPI'
import BucketPreview from '../components/BucketPreview'

export default function AllItems() {
  const [buckets, setBuckets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAll = async () => {
    try {
      const data = await getAllBuckets()
      setBuckets(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  const handleDelete = async (id) => {
    if (!confirm('Delete this bucket?')) return
    try {
      await deleteBucket(id)
      setBuckets(prev => prev.filter(b => b.id !== id))
    } catch (err) {
      alert(err.message)
    }
  }

  if (loading) return <div className="loading">Loading buckets...</div>
  if (error) return <div className="error">Error: {error}</div>

  return (
    <div className="page">
      <div className="page-header">
        <h1>My Custom Buckets</h1>
        <Link to="/create" className="btn btn-primary">+ New Bucket</Link>
      </div>

      {buckets.length === 0 ? (
        <div className="empty-state">
          <p>No buckets yet! <Link to="/create">Create your first one.</Link></p>
        </div>
      ) : (
        <div className="grid">
          {buckets.map(bucket => (
            <div key={bucket.id} className="card">
              <BucketPreview
                color={bucket.color}
                size={bucket.size}
                handle={bucket.handle}
                lid={bucket.lid}
                material={bucket.material}
              />
              <div className="card-body">
                <h3>{bucket.name}</h3>
                <div className="specs">
                  <span>📏 {bucket.size}</span>
                  <span>🎨 {bucket.color}</span>
                  <span>🔧 {bucket.material}</span>
                  <span>🤝 {bucket.handle}</span>
                  <span>🪣 {bucket.lid}</span>
                </div>
                <div className="card-price">${parseFloat(bucket.total_price).toFixed(2)}</div>
              </div>
              <div className="card-actions">
                <Link to={`/edit/${bucket.id}`} className="btn btn-secondary">Edit</Link>
                <button onClick={() => handleDelete(bucket.id)} className="btn btn-danger">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
