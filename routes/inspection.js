const express = require('express');
const router = express.Router();
const { getInspections, createInspection } = require('../controllers/inspectionController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, getInspections);
router.post('/', authMiddleware, createInspection);

module.exports = router;