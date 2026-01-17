const mongoose = require("mongoose");
const Listing = require("../models/listing.js");

const initData = require("./data.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("connected to db");
    })
    .catch((err) => {
        console.log(err);
    })


// url connection
async function main() {
    await mongoose.connect(MONGO_URL);
}


const initDB = async () => {
    await Listing.deleteMany( {});
    // adding owner to all listing and owner id is of demo3 which we created
    initData.data = initData.data.map((obj) => ({...obj, owner : "692818137dcba8fb5768a040"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};


initDB();