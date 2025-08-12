const express = require('express');
const newsController = require('../controller/news');
const router = express.Router();

//Create News
router.post('/news', newsController.createNews)
//read all news
router.get("/news", newsController.getAllNews)
//read news by id
router.get("/news/:id", newsController.getNewsById)
//update news
router.put("/news/:id", newsController.updateNews)
//delete news
router.delete("/news/:id", newsController.deleteNews)

module.exports = router;