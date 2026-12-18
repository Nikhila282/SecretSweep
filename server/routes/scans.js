import { Router } from 'express';
import Scan from '../models/Scan.js';
import { detect } from '../utils/detect.js';

const router = Router();
const notFound = (res) => res.status(404).json({ message: 'Not found' });

router.post('/', async (req, res, next) => {
  try {
    const { name, content } = req.body ?? {};
    if (typeof content !== 'string' || !content.trim()) return res.status(400).json({ message: 'Paste some code to scan' });
    // Only masked findings are saved; the pasted content is discarded
    res.status(201).json(await Scan.create({ name, findings: detect(content) }));
  } catch (err) { next(err); }
});

router.get('/', async (req, res, next) => {
  try { res.json(await Scan.find().sort('-createdAt').limit(50)); }
  catch (err) { next(err); }
});

router.get('/:id', async (req, res, next) => {
  try {
    const scan = await Scan.findById(req.params.id);
    scan ? res.json(scan) : notFound(res);
  } catch (err) { next(err); }
});

router.patch('/:id/findings/:findingId', async (req, res, next) => {
  try {
    const scan = await Scan.findById(req.params.id);
    const finding = scan?.findings.id(req.params.findingId);
    if (!finding) return notFound(res);
    finding.status = req.body.status;
    res.json(await scan.save());
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    (await Scan.findByIdAndDelete(req.params.id)) ? res.status(204).end() : notFound(res);
  } catch (err) { next(err); }
});

export default router;
