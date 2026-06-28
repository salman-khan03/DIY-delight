const BASE = '/api/buckets'

export const getAllBuckets = async () => {
  const res = await fetch(BASE)
  if (!res.ok) throw new Error('Failed to fetch buckets')
  return res.json()
}

export const getBucket = async (id) => {
  const res = await fetch(`${BASE}/${id}`)
  if (!res.ok) throw new Error('Failed to fetch bucket')
  return res.json()
}

export const createBucket = async (data) => {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error || 'Failed to create bucket')
  return json
}

export const updateBucket = async (id, data) => {
  const res = await fetch(`${BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error || 'Failed to update bucket')
  return json
}

export const deleteBucket = async (id) => {
  const res = await fetch(`${BASE}/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Failed to delete bucket')
  return res.json()
}
