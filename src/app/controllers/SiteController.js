class NewsController {
    home(req, res) {
        res.render('Home');
    }
    search(req, res) {
        res.render('Search');
    }
}

module.exports = new NewsController();
