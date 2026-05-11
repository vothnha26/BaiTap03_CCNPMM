/**
 * Middleware to simulate network delay.
 */
const delay = (req, res, next) => {
    setTimeout(() => {
        if (req.headers.authorization) {
            const token = req.headers.authorization.split(' ')[1];
            console.log(">>> Delay middleware - check token: ", token);
        }
        next();
    }, 3000);
}

module.exports = delay;
