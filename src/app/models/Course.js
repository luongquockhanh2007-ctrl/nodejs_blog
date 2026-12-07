const mongoose = require('mongoose');

const slug = require('mongoose-slug-generator');
const mongoose_delete = require('mongoose-delete');

const Schema = mongoose.Schema;
const Course = new Schema({
    name: { type: String, required: true },
    description: { type: String },
    videoid: { type: String, required: true },
    slug: { type: String, slug: 'name' },
}, {
    timestamps: true,
});


mongoose.plugin(slug);
Course.plugin(mongoose_delete, {
    deletedAt: true,
    overrideMethods: 'all'
});

module.exports = mongoose.model('Course', Course);