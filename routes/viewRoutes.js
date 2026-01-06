const express = require('express');
const router = express.Router();

// Middleware to check if logged in (for redirecting to dashboard if already logged in)
const redirectIfLoggedIn = (req, res, next) => {
    if (req.cookies.token) {
        return res.redirect('/dashboard');
    }
    next();
};

const protectView = (req, res, next) => {
    if (!req.cookies.token) {
        return res.redirect('/auth/login');
    }
    next();
};

router.get('/', (req, res) => {
    res.redirect('/dashboard');
});

router.get('/auth/login', redirectIfLoggedIn, (req, res) => {
    res.render('auth/login', { title: 'Login' });
});

router.get('/auth/register', redirectIfLoggedIn, (req, res) => {
    res.render('auth/register', { title: 'Register' });
});

router.get('/dashboard', protectView, (req, res) => {
    res.render('dashboard', { title: 'Dashboard' });
});

router.get('/utils/workout-form', protectView, (req, res) => {
    // Pass workout ID if editing, or null
    res.render('workout/form', { title: 'Manage Workout' });
});

router.get('/reports-view', protectView, (req, res) => {
    res.render('reports', { title: 'Reports' });
});

module.exports = router;
