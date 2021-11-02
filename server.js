const mongoose = require('mongoose')
const express = require("express");
const users = require("./users.json")
const Follower = require("./models/Follower");
const Article = require("./Article");
const fs = require('fs')
const bcrypt = require("bcrypt");
var ffprobe = require('ffprobe'),
    ffprobeStatic = require('ffprobe-static');
const { convertFourTwentty, videoQualities, convertThreeSixty, convertTwoFourty, convertSevenTwenty, generateThumbnailsOfVideo, convertTenEighty } = require("./videoConversion");
const { s3Uploading } = require('./s3uploadVideo');
const { createVideo } = require('./services/video');
const Notification = require("./models/Notification")
const BlockUser = require("./models/BlockUser")
const Session = require("./models/Session");
const User = require('./models/User');
const _ = require("lodash")
// console.log("🚀 ~ file: server.js ~ line 4 ~ users", JSON.parse(users[2]))

const connectDB = async () => {

    try {

        const conn = await mongoose.connect("mongodb+srv://news_dev:0K0ts8DE7dQId0SI@cluster0.q7vm8.mongodb.net/Vyzmo?retryWrites=true&w=majority", {
            useNewUrlParser: true,
            useCreateIndex: true,
            useUnifiedTopology: true,
            useFindAndModify: false,
        })

        console.log(`MongoDB connected ${conn.connection.host}`);
    } catch (err) {
        console.log(`Error ${err.message}`);
        process.exit(1);
    }

}


connectDB()



//Script for listing s3 Objects

// var AWS = require('aws-sdk');
// AWS.config.update({ accessKeyId: 'AKIASHRP6VSDCB6VMZID', secretAccessKey: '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' });
// var s3 = new AWS.S3();

// var params = {
//     Bucket: 'vyzmo-videos',
// }

// s3.listObjects(params, function (err, data) {
//     if (err) throw err;
//     console.log("data" , data);
// });






















//Script For User

// setTimeout(() => {
//     let mongoObject = {}
//     const migrateusersToMongo = async () => {

//         for (let i = 0; i < users.data.length; i++) {
//             let newObject = users.data[i]
//             // console.log("🚀 ~ file: server.js ~ line 33 ~ migrateusersToMongo ~ newObject", newObject)
//             mongoObject.username = newObject.username
//             mongoObject.firstName = newObject.first_name
//             mongoObject.lastName = newObject.last_name
//             mongoObject.gender = newObject.gender
//             mongoObject.age = newObject.age
//             mongoObject.about = newObject.about
//             mongoObject.phoneNumber = newObject.phone_number
//             mongoObject.facebook = newObject.facebook
//             mongoObject.tiktok = newObject.tiktok
//             mongoObject.twitter = newObject.twitter
//             mongoObject.instagram = newObject.instagram
//             mongoObject.password = "123456"
//             mongoObject.email = newObject.email

//             console.log("Start database")

//             let createdUser = await UserModal.create(mongoObject)
//             console.log("created user")
//             await Follower.create({ userId: createdUser._id });
//             await Notification.create({ notification_user_id: createdUser._id, count: 0 })
//             await BlockUser.create({ userId: createdUser._id })
//             await Session.create({ userId: createdUser._id })

//         }
//     }

//     migrateusersToMongo()

// }, 20000)






const fixAccountsPasswords = async () => {

    try {

        const users = await User.updateMany({ password: "123456" }, {
            password : await bcrypt.hash("123456", 12)
        })
        console.log("🚀 ~ file: server.js ~ line 128 ~ fixAccountsPasswords ~ users", users)

    } catch (error) {
        console.log("🚀 ~ file: server.js ~ line 128 ~ fixAccountsPasswords ~ error", error)

    }
}



fixAccountsPasswords()






























//Sccript for upload bulk videos to upload!



// const dir = './videos_uploading';

// const uploadingVideoswithConversions = async (videoFileName, user_id) => {


//     const videoInfo = await ffprobe(`./videos_uploading/${videoFileName}`, { path: ffprobeStatic.path })
//     const quality = videoInfo.streams[0].width;
//     console.log("🚀 ~ file: server.js ~ line 59 ~ app.post ~ quality", quality)




//     let result = await s3Uploading(`${__dirname}/videos_uploading/${videoFileName}`, videoFileName, user_id, quality, "mainVideo")
//     console.log("🚀 ~ file: server.js ~ line 109 ~ uploadingVideoswithConversions ~ result", result)


//     let videoObject = {
//         videoTitle: videoFileName,
//         originalVideo: result.originalVideo,
//         userId: result.userId,
//         videoDescription: videoFileName,
//         category: "Music",
//         privacy: "public",
//         isFeatureVideo : false
//     }

//     // ['Film Animation', 'Music', 'Sports', 'Gaming', 'Pets and Animals', 'Travel and Events', 'People Blogs', 'Comedy', 'Entertainment', 'News and Politics', 'How-to and Style', 'Non-profits and Activism', 'Pranks', 'Trailers', 'Food', 'Nature', 'Fashion', 'Kids', 'Cars', 'Decoration', 'Technology', 'Motivation', "Dancing", "Other"],




//     let doc = await createVideo(videoObject)
//     console.log("🚀 ~ file: server.js ~ line 61 ~ app.post ~ doc", doc)


//     // return

//     videoQualities(`${__dirname}/videos_uploading/${videoFileName}`, videoFileName, user_id, doc._id)

//     let resp = await generateThumbnailsOfVideo()
//     console.log("🚀 ~ file: server.js ~ line 64 ~ app.post ~ resp", resp)

//     if (quality == 2560) {
//         await convertTenEighty()
//         await convertSevenTwenty()
//         await convertFourTwentty()
//         await convertThreeSixty()
//         await convertTwoFourty()
//     }


//     if (quality == 1920) {
//         await convertSevenTwenty()
//         await convertFourTwentty()
//         await convertThreeSixty()
//         await convertTwoFourty()
//     }

//     if (quality == 1280) {
//         await convertFourTwentty()
//         await convertThreeSixty()
//         await convertTwoFourty()
//     }

//     if (quality == 854) {
//         await convertThreeSixty()
//         await convertTwoFourty()
//     }

//     if (quality == 640) {
//         await convertTwoFourty()
//     }



//     fs.unlinkSync(`videos_uploading/${videoFileName}`)
//     console.log("SUCCESS UPLOAD CONVRERT DATABSE GENERARTED")


// }


// const startUploading = async () => {

//     const files = fs.readdirSync(dir);
//     // console.log("🚀 ~ file: server.js ~ line 196 ~ files", files)


//     for (let i = 0; i < files.length ; i++) {
//         const allUsers = await User.find();
//         var firstRandomElement = _.shuffle(allUsers)[0];
//         // console.log("🚀 ~ file: server.js ~ line 196 ~ startUploading ~ firstRandomElement", firstRandomElement._id)
//         await uploadingVideoswithConversions(files[i], firstRandomElement._id)
//     }

// }

// startUploading()


