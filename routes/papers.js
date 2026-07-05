const express = require('express');
const router = express.Router();
const paperController = require('../controllers/paperController');
const { ensureAuthenticated } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', ensureAuthenticated, paperController.index);
router.get('/create', ensureAuthenticated, paperController.getCreate);
router.post('/', ensureAuthenticated, upload.single('pdfFile'), paperController.postCreate);
router.get('/:id', ensureAuthenticated, paperController.show);
router.get('/:id/edit', ensureAuthenticated, paperController.getEdit);
router.put('/:id', ensureAuthenticated, upload.single('pdfFile'), paperController.putEdit);
router.delete('/:id', ensureAuthenticated, paperController.deletePaper);

module.exports = router;
