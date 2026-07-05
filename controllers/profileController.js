const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.session.user._id);
    res.render('profile/index', { title: 'My Profile', user });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.putProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    let user = await User.findById(req.session.user._id);
    
    user.name = name;
    user.email = email;
    await user.save();

    req.session.user.name = user.name;
    req.session.user.email = user.email;

    req.flash('success_msg', 'Profile updated successfully');
    res.redirect('/profile');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error updating profile');
    res.redirect('/profile');
  }
};

exports.putPassword = async (req, res) => {
  const { oldPassword, newPassword, confirmPassword } = req.body;
  try {
    if (newPassword !== confirmPassword) {
      req.flash('error_msg', 'New passwords do not match');
      return res.redirect('/profile');
    }
    const user = await User.findById(req.session.user._id);
    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      req.flash('error_msg', 'Incorrect old password');
      return res.redirect('/profile');
    }
    
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    
    req.flash('success_msg', 'Password updated successfully');
    res.redirect('/profile');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error updating password');
    res.redirect('/profile');
  }
};
