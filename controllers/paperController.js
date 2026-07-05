const Paper = require('../models/Paper');
const fs = require('fs');
const path = require('path');

exports.index = async (req, res) => {
  try {
    let query = {};
    if (req.query.search) {
      query.title = { $regex: req.query.search, $options: 'i' };
    }
    if (req.query.category) {
      query.category = req.query.category;
    }
    
    // Sort logic
    let sort = { createdAt: -1 };
    if (req.query.sort === 'oldest') sort = { createdAt: 1 };
    if (req.query.sort === 'title') sort = { title: 1 };
    if (req.query.sort === 'year') sort = { year: -1 };

    const papers = await Paper.find(query).populate('uploadedBy', 'name').sort(sort);
    
    // Get unique categories for filter
    const allPapers = await Paper.find().select('category');
    const categories = [...new Set(allPapers.map(p => p.category))];

    res.render('papers/index', { 
        title: 'Research Papers', 
        papers,
        categories,
        searchQuery: req.query.search || '',
        activeCategory: req.query.category || '',
        activeSort: req.query.sort || 'newest'
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.getCreate = (req, res) => {
  res.render('papers/create', { title: 'Upload Paper' });
};

exports.postCreate = async (req, res) => {
  try {
    const { title, author, category, abstract, year } = req.body;
    
    if (!req.file) {
      req.flash('error_msg', 'Please upload a PDF file');
      return res.redirect('/papers/create');
    }

    const newPaper = new Paper({
      title,
      author,
      category,
      abstract,
      year,
      pdfFile: req.file.filename,
      uploadedBy: req.session.user._id
    });

    await newPaper.save();
    req.flash('success_msg', 'Paper uploaded successfully');
    res.redirect('/papers');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error uploading paper');
    res.redirect('/papers/create');
  }
};

exports.show = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id).populate('uploadedBy', 'name');
    if (!paper) {
      req.flash('error_msg', 'Paper not found');
      return res.redirect('/papers');
    }
    const isOwnerOrAdmin = req.session.user.role === 'admin' || paper.uploadedBy._id.toString() === req.session.user._id.toString();
    res.render('papers/show', { title: paper.title, paper, isOwnerOrAdmin });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.getEdit = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    if (!paper) {
      req.flash('error_msg', 'Paper not found');
      return res.redirect('/papers');
    }
    if (paper.uploadedBy.toString() !== req.session.user._id.toString() && req.session.user.role !== 'admin') {
      req.flash('error_msg', 'Not authorized');
      return res.redirect('/papers');
    }
    res.render('papers/edit', { title: 'Edit Paper', paper });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};

exports.putEdit = async (req, res) => {
  try {
    let paper = await Paper.findById(req.params.id);
    if (!paper) {
      req.flash('error_msg', 'Paper not found');
      return res.redirect('/papers');
    }
    if (paper.uploadedBy.toString() !== req.session.user._id.toString() && req.session.user.role !== 'admin') {
      req.flash('error_msg', 'Not authorized');
      return res.redirect('/papers');
    }

    const { title, author, category, abstract, year } = req.body;
    paper.title = title;
    paper.author = author;
    paper.category = category;
    paper.abstract = abstract;
    paper.year = year;

    if (req.file) {
      // Delete old file
      const oldPath = path.join(__dirname, '../public/uploads/', paper.pdfFile);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      paper.pdfFile = req.file.filename;
    }

    await paper.save();
    req.flash('success_msg', 'Paper updated successfully');
    res.redirect(`/papers/${paper._id}`);
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error updating paper');
    res.redirect('/papers');
  }
};

exports.deletePaper = async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    if (!paper) {
       req.flash('error_msg', 'Paper not found');
       return res.redirect('/papers');
    }
    if (paper.uploadedBy.toString() !== req.session.user._id.toString() && req.session.user.role !== 'admin') {
      req.flash('error_msg', 'Not authorized');
      return res.redirect('/papers');
    }
    
    // Delete file
    const filePath = path.join(__dirname, '../public/uploads/', paper.pdfFile);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await Paper.findByIdAndDelete(req.params.id);
    req.flash('success_msg', 'Paper deleted');
    res.redirect('/papers');
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Error deleting paper');
    res.redirect('/papers');
  }
};
