module.exports = {
  ensureAuthenticated: function(req, res, next) {
    if (req.session && req.session.user) {
      return next();
    }
    req.flash('error_msg', 'Please log in to view that resource');
    res.redirect('/login');
  },
  forwardAuthenticated: function(req, res, next) {
    if (req.session && req.session.user) {
      return res.redirect('/dashboard');
    }
    next();
  },
  ensureAdmin: function(req, res, next) {
    if (req.session && req.session.user && req.session.user.role === 'admin') {
      return next();
    }
    req.flash('error_msg', 'Access denied. Admins only.');
    res.redirect('/dashboard');
  }
};
