const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { forwardAuthenticated } = require('../middleware/auth');

router.get('/', forwardAuthenticated, (req, res) => {
    res.redirect('/login');
});

router.get('/login', forwardAuthenticated, authController.getLogin);
router.post('/login', authController.postLogin);

router.get('/register', forwardAuthenticated, authController.getRegister);
router.post('/register', authController.postRegister);

router.get('/logout', authController.logout);

module.exports = router;
