const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ArticleSchema = new Schema(
    {
        userId: {
            type: Schema.Types.ObjectId,
            ref: 'user',
            required: true,
        },
        articles: [
            {
                title: {
                    type: String,
                    required: false,
                },
                description: {
                    type: String,
                    required: false,
                },
                theArticle: {
                    type: String,
                    required: false,
                },
                category: {
                    type: String,
                    required: false,
                },
                imageUrl: {
                    type: String,
                    required: false,
                },
                tags: {
                    type: String,
                    required: false,
                },
                createdAt : {
                    type : Date,
                    default : Date.now()
                }

            }
        ]
    },
    { timestamps: true }
);



module.exports = mongoose.model('article', ArticleSchema)