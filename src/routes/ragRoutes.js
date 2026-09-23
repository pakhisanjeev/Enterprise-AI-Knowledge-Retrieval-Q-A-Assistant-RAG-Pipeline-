import express from 'express';
import { ingestDocument, queryDocument } from '../controllers/ragController.js';
import { validate } from '../middlewares/validate.js';
import { ingestSchema, querySchema } from '../validators/ragValidator.js';

const router = express.Router();

router.post('/ingest', validate(ingestSchema), ingestDocument);
router.post('/query', validate(querySchema), queryDocument);

export default router;
