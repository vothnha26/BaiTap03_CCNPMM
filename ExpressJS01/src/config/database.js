require('dotenv').config();
const mongoose = require('mongoose');

const dbState = [
    { value: 0, label: "Disconnected" },
    { value: 1, label: "Connected" },
    { value: 2, label: "Connecting" },
    { value: 3, label: "Disconnecting" }
];

/**
 * Establishes a connection to the MongoDB database using Mongoose.
 */
const connection = async () => {
    try {
        const options = {
            // Add any specific mongoose options here if needed
        };
        await mongoose.connect(process.env.MONGO_DB_URL, options);
        const state = Number(mongoose.connection.readyState);
        console.log(dbState.find(f => f.value === state).label, "to database");
    } catch (error) {
        console.error(">>> Error connecting to DB: ", error);
        throw error;
    }
}

module.exports = connection;
