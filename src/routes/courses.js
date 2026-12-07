const express = require('express');
const router = express.Router();
const coursesController = require('../app/controllers/CoursesController');
console.log('SERVER ĐANG CHẠY TẠI:', __filename);
router.use((req, res, next) => {
    console.log('COURSES ROUTER ĐÃ NHẬN REQUEST');
    console.log('METHOD:', req.method);
    console.log('URL:', req.originalUrl);
    next();
});

router.get('/create', coursesController.create);
router.post('/store', coursesController.store);
router.get('/:id/edit', coursesController.edit);
router.put('/:id', coursesController.update);
router.delete('/:id', coursesController.delete);
router.post('/handle-form-action', coursesController.handleSubmit);
router.patch('/:id/restore', coursesController.restore);
router.delete('/:id/force', coursesController.force);
router.get('/:slug', coursesController.show);

module.exports = router;
