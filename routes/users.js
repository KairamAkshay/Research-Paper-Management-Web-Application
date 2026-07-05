const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { ensureAuthenticated, ensureAdmin } = require('../middleware/auth');

router.get('/', ensureAuthenticated, ensureAdmin, userController.index);
router.get('/:id/edit', ensureAuthenticated, ensureAdmin, userController.getEdit);
router.put('/:id', ensureAuthenticated, ensureAdmin, userController.putEdit);
router.delete('/:id', ensureAuthenticated, ensureAdmin, userController.deleteUser);

module.exports = router;
