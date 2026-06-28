import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createBucket } from '../services/BucketsAPI'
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

const DEFAULT = { name: '', size: 'Medium', color: 'Red', material: 'Plastic', handle: 'Single', lid: 'No Lid' }

export default function CreateItem() {
  const navigate = useNavigate()
  const [form, setForm] = useState(DEFAULT)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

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
      await createBucket({ ...form, total_price: total })
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page">
      <h1>Build Your Bucket</h1>
      <div className="builder-layout">
        <form className="builder-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Bucket Name</label>
            <input
              type="text"
              placeholder="e.g. My Workshop Buddy"
              value={form.name}
              onChange={e => handleChange('name', e.target.value)}
              className="input"
            />
          </div>

          {Object.entries(OPTIONS).map(([field, opts]) => (
            <div key={field} className="form-group">
              <label>
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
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

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting || !!comboError}>
            {submitting ? 'Saving...' : 'Save My Bucket'}
          </button>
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
