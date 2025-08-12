const db = require('../config/db');

const createNews = (title, content, category, published_at) => {

  const sql = `INSERT INTO news (title, content, category, published_at) VALUES ($1, $2, $3, $4)`;
  const values = [title, content, category, published_at];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error inserting news:', err);
    } else {
      console.log('News created successfully:', result);
    }
  });
};

const getAllNews = () => {
    const sql = "SELECT * FROM news"
    db.query(sql, (err, result) => {
        if(err) {
            console.log('error get data', err);
        } else {
            console.log('success', result)
        }
    })
}

const getNewsbyId = (id) => {
    const sql = "SELECT * FROM news WHERE id = value"
    const value = id
    db.query(sql, value, (err, result) => {
        if(err) {
            console.log('error get data', err);
        }else {
            console.log('success', result)
        }
    })
}

const updateNews = (id, title, content, category) => {
    const sql = "UPDATE news set title, content, category WHERE id = value"
    const value = id
    db.query(sql, value, (err, result) => {
      if(err) {
        console.log('errror update data', err);
      } else {
        console.log('success', result)
      }
    })
}

const deleteNews = (id) => {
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
  createNews,
  getAllNews,
  getNewsbyId,
  updateNews,
  deleteNews
}