const Video = require("../models/Video");


const createVideo = (obj) => {
    return Video.create(obj);
};

const updateVideo = (id, obj) => {
    return Video.findOneAndUpdate({ _id: id }, { $set: obj }, { new: true });
};
const getFeatureVideos = (id, obj) => {
    return Video.find({isFeatureVideo : true}).populate("userId", "username avatar");
};

const deleteVideo = (id) => {
    return Video.findOneAndDelete({ _id: id });
};


const getAllVideos = (obj) => {
    return Video.find().populate("userId", "username avatar")
};

const userVideos = (id) => {
    return Video.find({ userId: id }).populate("userId", "username avatar")
};

const videosByCategory = (obj) => {
    return Video.find(obj).populate("userId", "username")
};

const videosById = (obj) => {
    // Video.updateMany({ share: 0 }, { reviewPoints: [] })
    return Video.findOne(obj).populate("userId", "username avatar").populate("comments.userId", "username time avatar").populate("comments.reply.userId", "username time avatar")
    // return Video.updateMany({ share: 0 }, {
    //     reviewPoints: [{
    //         userId
    //             :
    //             "6101798d425f160988d402de",
    //         point
    //             :
    //             5
    //     }]
    // })
};

const relatedWatchVideos = (title) => {
    return Video.find({ $text: { $search: title } }).populate("userId", "username avatar createdAt realViews")
};


const topViewers = () => {
    return Video.find().sort({realViews : -1}).select("realViews").populate("userId","username avatar _id rating")
};

const topDownloaders = () => {
    return Video.find().sort({downloads : -1}).populate("userId","username avatar _id rating").limit(10)
};

const topShares = () => {
    return Video.find().sort({share : -1}).populate("userId","username avatar _id rating").limit(10)
};

const topTrending = () => {
    return Video.find().sort({realViews : -1}).populate("userId","username avatar _id rating")
};







const searchVideosByTitle = (title) => {
    let s = `.*${title}.*`
    return Video.aggregate([{ "$match": { "videoTitle": { $regex: s.toString(), $options: 'i' } } }])
    // return Video.find({$text: {$search: title}})
};




const addSevenTwentyVideo = (id, url) => {
    return Video.findOneAndUpdate({ _id: id }, { $set: { "qualities.sevenTwenty": url } }, { new: true });
};


const addtenEightyVideo = (id, url) => {
    return Video.findOneAndUpdate({ _id: id }, { $set: { "qualities.tenEighty": url } }, { new: true });
};

const addfourEightyVideo = (id, url) => {
    return Video.findOneAndUpdate({ _id: id }, { $set: { "qualities.fourEighty": url } }, { new: true });
};



const addthreeSixtyVideo = (id, url) => {

    return Video.findOneAndUpdate({ _id: id }, { $set: { "qualities.threeSixty": url } }, { new: true });
};


const addtwoFourtyVideo = (id, url) => {
    return Video.findOneAndUpdate({ _id: id }, { $set: { "qualities.twoFourty": url } }, { new: true });
};






module.exports = {
    createVideo,
    topDownloaders,
    addSevenTwentyVideo,
    addtenEightyVideo,
    addfourEightyVideo,
    addthreeSixtyVideo,
    addfourEightyVideo,
    addtwoFourtyVideo,
    getAllVideos,
    videosByCategory,
    updateVideo,
    videosById,
    relatedWatchVideos,
    userVideos,
    searchVideosByTitle,
    deleteVideo,
    getFeatureVideos,
    topViewers,
    topShares,
    topTrending
};