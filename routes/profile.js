const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const { ensureAuthenticated } = require('../middleware/auth');

router.get('/', ensureAuthenticated, profileController.getProfile);
router.put('/', ensureAuthenticated, profileController.putProfile);
router.put('/password', ensureAuthenticated, profileController.putPassword);

module.exports = router;
