const Course = require('../models/Course')
const { mongooseToObject } = require('../../util/mongoose')
class CoursesController {
    show(req, res, next) {
        Course.findOne({ slug: req.params.slug })
        .then(course => {
            res.render('course/show', { course: mongooseToObject(course) })
        })
        .catch(next)
    }


    create(req, res, next) {
        res.render('course/create')
    }

    store(req, res, next) {
        const course = new Course(req.body);

        console.log('BODY', req.body)

        course.save()
            .then(() => {
                res.redirect('/');
            })
            .catch();
    }

    edit(req, res, next) {
        Course.findById(req.params.id)
            .then(course => res.render('course/edit', {
                course: mongooseToObject(course)
            }))
            .catch(next)
    }

    update(req, res, next) {
        Course.updateOne({_id: req.params.id}, req.body)
        .then(() => res.redirect('/me/stored/courses'))
        .catch(next)
    }
    delete(req, res, next) {
        Course.delete({_id: req.params.id})
        .then(() => res.redirect('/me/stored/courses'))
        .catch(next)
    }
    restore(req, res, next) {
        Course.restore({_id: req.params.id})
        .then(() => res.redirect('/me/trash/courses'))
        .catch(next)
    }
    force(req, res, next) {
        Course.deleteOne({_id: req.params.id})
        .then(() => res.redirect('/me/trash/courses'))
        .catch(next)
    }
    handleSubmit(req, res, next) {
        switch(req.body.action) {
            case 'delete':
                Course.delete({_id: { $in: req.body.coursesIds }})
                    .then(() => res.redirect('/me/stored/courses'))
                    .catch(next)
                break
            default:
                res.json({message: 'Action is invalids'})
        }
    }
}

module.exports = new CoursesController();
