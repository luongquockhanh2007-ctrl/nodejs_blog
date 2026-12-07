const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect('mongodb://localhost:27017/f8_education_dev');

        console.log("Connect Success");
    } catch(error) {
        console.log("Connect False");
        console.log(error);
    }
}

module.exports = { connect };