const express = require('express');
const authRoute = require('./auth.route');
const userRoute = require('./user.route');
const recordRoute = require('./record.route');
const analyticsRoute = require('./analytics.route');

const router = express.Router();

const defaultRoutes = [
  {
    path: '/auth',
    route: authRoute,
  },
  {
    path: '/users',
    route: userRoute,
  },
  {
    path: '/records',
    route: recordRoute,
  },
  {
    path: '/analytics',
    route: analyticsRoute,
  },
];

defaultRoutes.forEach((route) => {
  router.use(route.path, route.route);
});

module.exports = router;
