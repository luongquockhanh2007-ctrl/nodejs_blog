const newRoute = require('./news');
const coursesRoute = require('./courses');
const siteRoute = require('./site');
const meRoute = require('./me');
console.log('ME ROUTE:', meRoute);
function route(app) {
    app.use('/news', newRoute);
    app.use('/courses', coursesRoute);
    app.use('/me', meRoute);
    app.use('/', siteRoute);
}

module.exports = route;
