const db = require('../config/db');
const announcementModel = require("../models/announcement");

const createannouncement = async (req, res) => {
  try{
    const Announcement = await announcementModel.createAnnouncement();
    res.json(Announcement);
  } catch (error) {
    res.status(500).json({message : error.message})
  }
}

const getAllAnnouncement = async (req, res) => {
      try {
        const Announcement  = await announcementModel.getAllAnnouncement();
        res.json(Announcement);
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    };

const getAnnouncementById = async (req, res) => {
      try {
        const Announcement = await announcementModel.getAnnouncementbyId(req.params.id);
        if (Announcement) {
          res.json(Announcement);
        } else {
          res.status(404).json({ message: 'announcement not found' });
        }
      } catch (error) {
        res.status(500).json({ message: error.message });
      }
    };

const updateAnnouncement = async (req, res) => {
  try {
    const announcementId = req.params.id;
    const updatedAnnouncementData = req.body;

    const Announcement = await announcementModel.updateAnnouncement (announcementId, updatedAnnouncementData );

    if (!Announcement) {
      return res.status(404).json({ message: 'Announcement not found' });
    }

    res.status(200).json({ message: 'Announcement updated successfully', News });
  } catch (error) {
    res.status(500).json({ message: 'Error updating Announcement', error: error.message });
  }
};

const deleteAnnouncement = async (req, res) => {
  try {
    const AnnouncementId = req.params.id;
    const Announcement = await announcementModel.deleteAnnouncement(NewsId);
    if (!News) {
      return res.status(404).json({ message: 'announcement not found' });
    }

    res.status(200).json({ message: ' Announcement delete successfully', News });
  } catch (error) {
    res.status(500).json({ message: 'Error updating News', error: error.message });
  }
}

module.exports = {
    createannouncement,
    getAllAnnouncement,
    getAnnouncementById,
    updateAnnouncement,
    deleteAnnouncement
}

