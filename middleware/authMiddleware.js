const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

const authMiddleware = (req, res, next) => {
    // Check for token in cookies or headers
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];

    if (!token) {
        // If it's an API request return 401, if it's a view request redirect to login?
        // For now, let's assume if it accepts HTML we redirect.
        if (req.accepts('html')) {
            return res.redirect('/auth/login');
        }
        return res.status(401).json({ error: 'Access denied. No token provided.' });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        if (req.accepts('html')) {
            return res.redirect('/auth/login');
        }
        res.status(400).json({ error: 'Invalid token.' });
    }
};

module.exports = authMiddleware;
