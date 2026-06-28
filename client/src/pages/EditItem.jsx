import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getBucket, updateBucket } from '../services/BucketsAPI'
import { calcTotal, PRICES } from '../utilities/calcPrice'
import { validateCombo } from '../utilities/validation'
import BucketPreview from '../components/BucketPreview'

const OPTIONS = {
  size: ['Small', 'Medium', 'Large'],
  color: ['Red', 'Blue', 'Green', 'Black', 'Silver', 'Yellow', 'Orange'],
  material: ['Plastic', 'Metal', 'Rubber'],
  handle: ['None', 'Single', 'Double', 'Rope'],
  lid: ['No Lid', 'Snap Lid', 'Lock Lid']
}

export default function EditItem() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(null)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getBucket(id).then(data => {
      setForm({
        name: data.name,
        size: data.size,
        color: data.color,
        material: data.material,
        handle: data.handle,
        lid: data.lid
      })
    }).catch(err => setError(err.message))
  }, [id])

  if (!form && !error) return <div className="loading">Loading...</div>
  if (error && !form) return <div className="error">Error: {error}</div>

  const total = calcTotal(form)
  const comboError = validateCombo(form)

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationError = validateCombo(form)
    if (validationError) { setError(validationError); return }
    if (!form.name.trim()) { setError('Please give your bucket a name!'); return }

    setSubmitting(true)
    try {
      await updateBucket(id, { ...form, total_price: total })
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <h1>Edit Your Bucket</h1>
      <div className="builder-layout">
        <form className="builder-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Bucket Name</label>
            <input
              type="text"
              value={form.name}
              onChange={e => handleChange('name', e.target.value)}
              className="input"
            />
          </div>

          {Object.entries(OPTIONS).map(([field, opts]) => (
            <div key={field} className="form-group">
              <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <div className="option-pills">
                {opts.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    className={`pill ${form[field] === opt ? 'pill-active' : ''}`}
                    onClick={() => handleChange(field, opt)}
                  >
                    {opt}
                    <span className="pill-price">+${PRICES[field][opt] || 0}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          {(error || comboError) && (
            <div className="error-banner">{error || comboError}</div>
          )}

          <div className="price-summary">
            <span>Total Price</span>
            <span className="price-total">${total.toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancel</button>
            <button type="submit" className="btn btn-primary btn-block" disabled={submitting || !!comboError}>
              {submitting ? 'Saving...' : 'Update Bucket'}
            </button>
          </div>
        </form>

        <div className="preview-panel">
          <h3>Live Preview</h3>
          <BucketPreview
            color={form.color}
            size={form.size}
            handle={form.handle}
            lid={form.lid}
            material={form.material}
          />
          <div className="preview-breakdown">
            {Object.entries(PRICES).map(([field, prices]) => (
              <div key={field} className="breakdown-row">
                <span>{field.charAt(0).toUpperCase() + field.slice(1)} ({form[field]})</span>
                <span>${(prices[form[field]] || 0).toFixed(2)}</span>
              </div>
            ))}
            <div className="breakdown-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
