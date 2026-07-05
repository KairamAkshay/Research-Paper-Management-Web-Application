const Paper = require('../models/Paper');
const User = require('../models/User');

exports.getDashboard = async (req, res) => {
  try {
    const totalPapers = await Paper.countDocuments();
    const totalUsers = await User.countDocuments();
    const recentUploads = await Paper.find().sort({ createdAt: -1 }).limit(5).populate('uploadedBy', 'name');
    
    // Calculate storage used
    const fs = require('fs');
    const path = require('path');
    const uploadsDir = path.join(__dirname, '../public/uploads');
    let storageUsed = 0;
    if (fs.existsSync(uploadsDir)) {
        const files = fs.readdirSync(uploadsDir);
        files.forEach(file => {
            if(file !== '.gitkeep') {
                const filePath = path.join(uploadsDir, file);
                const stats = fs.statSync(filePath);
                storageUsed += stats.size;
            }
        });
    }
    const storageUsedMB = (storageUsed / (1024 * 1024)).toFixed(2);

    // Chart Data Preparation: Papers per month
    const currentYear = new Date().getFullYear();
    const papersThisYear = await Paper.find({
        createdAt: { $gte: new Date(`${currentYear}-01-01`), $lte: new Date(`${currentYear}-12-31T23:59:59.999Z`) }
    });
    const monthlyData = new Array(12).fill(0);
    papersThisYear.forEach(paper => {
        const month = paper.createdAt.getMonth();
        monthlyData[month]++;
    });

    // Chart Data Preparation: Papers by category
    const papers = await Paper.find();
    const categoryCount = {};
    papers.forEach(p => {
        categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    });

    res.render('dashboard/index', {
      title: 'Dashboard',
      totalPapers,
      totalUsers,
      recentUploads,
      storageUsedMB,
      chartData: JSON.stringify({
          monthlyData,
          categoryLabels: Object.keys(categoryCount),
          categoryData: Object.values(categoryCount)
      })
    });

  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
};
