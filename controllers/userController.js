const User = require('../models/User');

exports.index = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.render('users/index', { title: 'Manage Users', users });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.getEdit = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      req.flash('error_msg', 'User not found');
      return res.redirect('/users');
    }
    res.render('users/edit', { title: 'Edit User Role', editUser: user });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.putEdit = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      req.flash('error_msg', 'User not found');
      return res.redirect('/users');
    }
    
    // Prevent removing own admin privileges directly
    if (user._id.toString() === req.session.user._id.toString() && req.body.role !== 'admin') {
        req.flash('error_msg', 'You cannot remove your own admin role');
        return res.redirect('/users');
    }

    user.role = req.body.role;
    await user.save();
    
    if (user._id.toString() === req.session.user._id.toString()) {
        req.session.user.role = user.role;
    }

    req.flash('success_msg', 'User role updated');
    res.redirect('/users');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      req.flash('error_msg', 'User not found');
      return res.redirect('/users');
    }
    if (user._id.toString() === req.session.user._id.toString()) {
      req.flash('error_msg', 'You cannot delete yourself');
      return res.redirect('/users');
    }
    await User.findByIdAndDelete(req.params.id);
    req.flash('success_msg', 'User deleted');
    res.redirect('/users');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
