const db = require('../config/db');

const createAnnouncement = (title, content, category, published_at) => {

  const sql = `INSERT INTO announcement (title, content, category, published_at) VALUES ($1, $2, $3, $4)`;
  const values = [title, content, category, published_at];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error inserting announcement:', err);
    } else {
      console.log('announcement created successfully:', result);
    }
  });
};

const getAllAnnouncement = () => {
    const sql = "SELECT * FROM announcement"
    db.query(sql, (err, result) => {
        if(err) {
            console.log('error get data', err);
        } else {
            console.log('success', result)
        }
    })
}

const getAnnouncementbyId = (id) => {
    const sql = "SELECT * FROM announcement WHERE id = value"
    const value = id
    db.query(sql, value, (err, result) => {
        if(err) {
            console.log('error get data', err);
        }else {
            console.log('success', result)
        }
    })
}

const updateAnnouncement = (id, title, content, category) => {
    const sql = "UPDATE announcement set title, content, category WHERE id = value"
    const value = id
    db.query(sql, value, (err, result) => {
      if(err) {
        console.log('errror update data', err);
      } else {
        console.log('success', result)
      }
    })
}

const deleteAnnouncement = (id) => {
  const sql = "DELETE news WHERE id = value"
  const value = id
  db.query(sql,value, (err, result) => {
    if(err) {
      console.log('error delete data', err);
    }else {
      console.log('success', result)
    }
  })
}

module.exports = {
  createAnnouncement,
  getAllAnnouncement,
  getAnnouncementbyId,
  updateAnnouncement,
  deleteAnnouncement
}