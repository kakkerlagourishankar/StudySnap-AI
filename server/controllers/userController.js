/*
  userController.js
  -----------------
  Handles user profile operations:
  - Update profile
  - Get user stats (total summaries, favorites, etc.)
*/

const User = require('../models/User');
const Summary = require('../models/Summary');

// Update user profile (name, avatar)
const updateProfile = async (req, res) => {
  try {
    const { name, avatar } = req.body;
    const userId = req.userId;

    const user = await User.findByIdAndUpdate(
      userId,
      { name, avatar },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to update profile: ' + err.message
    });
  }
};

// Get user dashboard statistics
const getStats = async (req, res) => {
  try {
    const userId = req.userId;

    const totalSummaries = await Summary.countDocuments({ user: userId });
    const favoriteSummaries = await Summary.countDocuments({ user: userId, isFavorite: true });
    const totalFlashcards = await Summary.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: { $size: '$flashcards' } } } }
    ]);
    const totalMcqs = await Summary.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: { $size: '$mcqs' } } } }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalSummaries,
        favoriteSummaries,
        totalFlashcards: totalFlashcards[0]?.total || 0,
        totalMcqs: totalMcqs[0]?.total || 0
      }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch stats: ' + err.message
    });
  }
};

module.exports = { updateProfile, getStats };
