const express = require('express');
const announcementController = require('../controller/announcement');
const router = express.Router();

//Create 
router.post('/announcement', announcementController.createannouncement)
//read all 
router.get("/announcement", announcementController.getAllAnnouncement)
//read by id
router.get("/announcement/:id", announcementController.getAnnouncementById)
//update 
router.put("/announcement/:id", announcementController.updateAnnouncement)
//delete 
router.delete("/announcement/:id", announcementController.deleteAnnouncement)

module.exports = router;