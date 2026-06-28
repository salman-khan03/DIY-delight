import express from 'express'
import { getAllBuckets, getBucket, createBucket, updateBucket, deleteBucket } from '../controllers/bucketsController.js'

const router = express.Router()

router.get('/buckets', getAllBuckets)
router.get('/buckets/:id', getBucket)
router.post('/buckets', createBucket)
router.put('/buckets/:id', updateBucket)
router.delete('/buckets/:id', deleteBucket)

export default router
