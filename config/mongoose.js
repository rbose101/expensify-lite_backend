const mongoose = require("mongoose");
const logger = require("./logger");

function connectDB() {
    mongoose.connect(process.env.DB_URL)
        .then(() => logger.info("Connection to Database Successful"))
        .catch((err) => logger.error(err))
}
module.exports = { connectDB }