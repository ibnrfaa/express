const express = require('express');
const db = require("./config/db");
const newsRoutes = require("./routes/news")
const announcementRoutes = require("./routes/announcement")
const app = express();

app.use(express.json());

app.use("/", newsRoutes)
app.use("/", announcementRoutes)
app.listen(4000, () =>{
    console.log('server berjalan di port 4000')
})