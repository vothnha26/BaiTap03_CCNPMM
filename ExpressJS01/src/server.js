require('dotenv').config();
const express = require('express');
const configViewEngine = require('./config/viewEngine');
const apiRoutes = require('./routes/api');
const connection = require('./config/database');
const { getHomepage } = require('./controllers/homeController');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 8888;

// Middleware configurations
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Config view engine
configViewEngine(app);

// Web routes
const webRouter = express.Router();
webRouter.get("/", getHomepage);
app.use('/', webRouter);

// API routes
app.use('/v1/api/', apiRoutes);

(async () => {
    try {
        // Connect to database
        await connection();

        // Start server
        app.listen(port, '0.0.0.0', () => {
            console.log(`Backend Nodejs App listening on port ${port} - Author: Võ Thanh Nhã`);
        });
    } catch (error) {
        console.log(">>> Error connect to DB: ", error);
    }
})();
