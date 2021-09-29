const mongoose = require('mongoose')
const express = require("express");
const users = require("./users.json")
const UserModal = require("./UserModal")
const Follower = require("./Follower");
const Article = require("./Article");
const fs = require('fs')
var ffprobe = require('ffprobe'),
    ffprobeStatic = require('ffprobe-static');
const { convertFourTwentty, videoQualities, convertThreeSixty, convertTwoFourty, convertSevenTwenty, generateThumbnailsOfVideo, convertTenEighty } = require("./videoConversion");
const { s3Uploading } = require('./s3uploadVideo');
const { createVideo } = require('./services/video');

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
//     Bucket: 'vvv-test',
// }

// s3.listObjects(params, function (err, data) {
//     if (err) throw err;
//     console.log("data" , data);
// });



//Script For User

// let mongoObject = {}
// const migrateusersToMongo = async () => {

//     for(let i = 0 ; i< users.data.length ; i++){
//         let newObject = users.data[i]
//         // console.log("🚀 ~ file: server.js ~ line 33 ~ migrateusersToMongo ~ newObject", newObject)
//         mongoObject.username = newObject.username
//         mongoObject.firstName = newObject.first_name
//         mongoObject.lastName = newObject.last_name
//         mongoObject.gender = newObject.gender
//         mongoObject.age = newObject.age
//         mongoObject.about = newObject.about
//         mongoObject.phoneNumber = newObject.phone_number
//         mongoObject.facebook = newObject.facebook
//         mongoObject.tiktok = newObject.tiktok
//         mongoObject.twitter = newObject.twitter
//         mongoObject.instagram = newObject.instagram
//         mongoObject.password = newObject.password
//         mongoObject.email = newObject.email


//         let createdUser = await UserModal.create(mongoObject)
//         console.log("🚀 ~ file: server.js ~ line 53 ~ migrateusersToMongo ~ createdUser", createdUser)
//         await Follower.create({ userId: createdUser._id })
//         await Article.create({ userId: createdUser._id })

//     }
// }

// migrateusersToMongo()

let totalVideos = []

const dir = './videos_uploading';






const uploadingVideoswithConversions = async (videoFileName, user_id) => {


    const videoInfo = await ffprobe(`./videos_uploading/${videoFileName}`, { path: ffprobeStatic.path })
    const quality = videoInfo.streams[0].width;
    console.log("🚀 ~ file: server.js ~ line 59 ~ app.post ~ quality", quality)




    let result = await s3Uploading(`${__dirname}/videos_uploading/${videoFileName}`, videoFileName, user_id, quality, "mainVideo")
    console.log("🚀 ~ file: server.js ~ line 109 ~ uploadingVideoswithConversions ~ result", result)

    
    let videoObject = {
        videoTitle : videoFileName,
        originalVideo : result.originalVideo,
        userId : result.userId,
        videoDescription : videoFileName,
        category : "Music",
        privacy : "public"
    }
    
    
    
    
    let doc = await createVideo(videoObject)
    console.log("🚀 ~ file: server.js ~ line 61 ~ app.post ~ doc", doc)
    
    
    // return
    
    videoQualities(`${__dirname}/videos_uploading/${videoFileName}`, videoFileName, user_id, doc._id)

    let resp = await generateThumbnailsOfVideo()
    console.log("🚀 ~ file: server.js ~ line 64 ~ app.post ~ resp", resp)

    if (quality == 2560) {
        await convertTenEighty()
        await convertSevenTwenty()
        await convertFourTwentty()
        await convertThreeSixty()
        await convertTwoFourty()
    }


    if (quality == 1920) {
        await convertSevenTwenty()
        await convertFourTwentty()
        await convertThreeSixty()
        await convertTwoFourty()
    }

    if (quality == 1280) {
        await convertFourTwentty()
        await convertThreeSixty()
        await convertTwoFourty()
    }

    if (quality == 854) {
        await convertThreeSixty()
        await convertTwoFourty()
    }

    if (quality == 640) {
        await convertTwoFourty()
    }



    fs.unlinkSync(`videos_uploading/${videoFileName}`)
    console.log("SUCCESS UPLOAD CONVRERT DATABSE GENERARTED")


}


const startUploading = async () => {

    const files = fs.readdirSync(dir);
    console.log("🚀 ~ file: server.js ~ line 196 ~ files", files)


    for (let i = 0; i < files.length; i++) {

        await uploadingVideoswithConversions(files[i], "61406ef2de87380016ea28a0")
    }

}

startUploading()


