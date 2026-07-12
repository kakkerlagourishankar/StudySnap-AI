/*
  historyController.js
  --------------------
  Handles all history-related operations:
  - Get all summaries for the logged-in user
  - Search summaries
  - Get a single summary by ID
  - Delete a summary
  - Toggle favorite status
*/

const Summary = require('../models/Summary');

// Get all summaries for the logged-in user
const getHistory = async (req, res) => {
  try {
    const userId = req.userId;

    // Optional query params for search and sort
    const { search, sort = 'createdAt', order = 'desc' } = req.query;

    // Build query: only summaries belonging to this user
    const query = { user: userId };

    // If search is provided, use MongoDB text search or regex
    if (search && search.trim()) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } }
      ];
    }

    // Sort direction
    const sortOrder = order === 'asc' ? 1 : -1;

    const summaries = await Summary.find(query)
      .sort({ [sort]: sortOrder })
      .select('-__v'); // exclude version key

    res.status(200).json({
      success: true,
      count: summaries.length,
      summaries
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch history: ' + err.message
    });
  }
};

// Get a single summary by ID
const getSummaryById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const summary = await Summary.findOne({ _id: id, user: userId });

    if (!summary) {
      return res.status(404).json({
        success: false,
        message: 'Summary not found.'
      });
    }

    res.status(200).json({
      success: true,
      summary
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch summary: ' + err.message
    });
  }
};

// Delete a summary by ID
const deleteSummary = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const summary = await Summary.findOneAndDelete({ _id: id, user: userId });

    if (!summary) {
      return res.status(404).json({
        success: false,
        message: 'Summary not found or already deleted.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Summary deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete summary: ' + err.message
    });
  }
};

// Toggle favorite status of a summary
const toggleFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.userId;

    const summary = await Summary.findOne({ _id: id, user: userId });

    if (!summary) {
      return res.status(404).json({
        success: false,
        message: 'Summary not found.'
      });
    }

    summary.isFavorite = !summary.isFavorite;
    await summary.save();

    res.status(200).json({
      success: true,
      message: summary.isFavorite ? 'Added to favorites' : 'Removed from favorites',
      summary
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to toggle favorite: ' + err.message
    });
  }
};

module.exports = { getHistory, getSummaryById, deleteSummary, toggleFavorite };
