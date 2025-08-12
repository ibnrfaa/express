const db = require('../config/db');
const newsModel = require("../models/news");

const createNews = async (req, res) => {
  try{
    const News = await newsModel.createNews();
    res.json(News);
  } catch (error) {
    res.status(500).json({message : error.message})
  }
}

const getAllNews = async (req, res) => {
      try {
        const News = await newsModel.getAll();
        res.json(News);
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    };

const getNewsById = async (req, res) => {
      try {
        const News = await newsModel.getNewsbyId(req.params.id);
        if (News) {
          res.json(News);
        } else {
          res.status(404).json({ message: 'News not found' });
        }
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    };

const updateNews = async (req, res) => {
  try {
    const NewsId = req.params.id;
    const updatedNewsData = req.body;

    const News = await newsModel.updateNews (NewsId, updatedNewsData);

    if (!News) {
      return res.status(404).json({ message: 'News not found' });
    }

    res.status(200).json({ message: 'News updated successfully', News });
  } catch (error) {
    res.status(500).json({ message: 'Error updating News', error: error.message });
  }
};

const deleteNews = async (req, res) => {
  try {
    const NewsId = req.params.id;
    const News = await newsModel.deleteNews (NewsId);
    if (!News) {
      return res.status(404).json({ message: 'News not found' });
    }

    res.status(200).json({ message: 'News delete successfully', News });
  } catch (error) {
    res.status(500).json({ message: 'Error updating News', error: error.message });
  }
}

module.exports = {
  createNews,
  getAllNews,
  getNewsById,
  updateNews,
  deleteNews
}

