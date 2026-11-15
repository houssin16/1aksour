const express = require("express");
const Router = express.Router();
const path = require("path");
const multer = require("multer");

// Controllers
const { Status_Online_Offline,registerUser, loginUser, getProfile, GetUserprofile, logoutUser  } = require("../Contllors/authController");
const { verifyToken } = require("../Contllors/MIDDELWARE.JS");
const { 
    createPost,
    getPosts,
    deletePost,
    UpdatePost, 
    GetMyPosts, 
    ChengeImageUser, 
    GetPostById ,
    GetMyDataUser,
  AddCoverImageSendFun,GetPost ,GetPost_one_user } = require("../Contllors/postController");
const { addComment, getComments } = require("../Contllors/commentController");
const { ReplyComment, GetReplyComment } = require('../Contllors/ReplyComment');
const { PostLikess, Get___Likes } = require('../Contllors/LikesPost');
const { UpdateComment } = require('../Contllors/UpdateComments');
const {Deletecommentee}  = require ('../Contllors/commentController')
const {SendMessageprsone , GetMessages} = require('../Contllors/MessageControlls')
const {SendFriendRequestQ , GetFrindesRequest ,AccptedRequestFrineds ,GetFrindesContacts} = require("../Contllors/FriendRequest")
const {SuggestionsFriends ,SearchFrindes ,GetJustFrinedAll} = require('../Contllors/Suggestions')
// Multer
const storageAvatar = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage: storageAvatar });

// Routes
Router.post("/register", upload.single("avatar"),registerUser);
Router.post("/login", loginUser);
Router.get("/profile", verifyToken, getProfile);



Router.get('/posts/user/:id', GetPostById);
// Posts
Router.post("/posts", verifyToken, upload.single("image"),createPost);
Router.get("/posts", getPosts);
Router.delete("/posts/:id", verifyToken, deletePost);
Router.post('/posts/:id/like', verifyToken, PostLikess);
Router.get('/posts/likes', verifyToken, Get___Likes);
Router.put("/posts/:id", verifyToken, upload.single("image"),UpdatePost);
Router.put("/ChengeImage",  upload.single("avatar"),verifyToken,ChengeImageUser);  
Router.get("/GetUser/:id" ,verifyToken  ,GetMyDataUser )
Router.get("/posts/:id", GetPost)
Router.post('/AddCover-image',upload.single("coverImage"),verifyToken ,AddCoverImageSendFun)
console.log("verifyToken:", typeof verifyToken);
console.log("Deletecomment:", typeof Deletecommentee);
Router.delete('/deletetcommenst/:id',verifyToken ,Deletecommentee)
// Comments
Router.post("/posts/:id/comments", verifyToken, addComment);
Router.get("/posts/:id/comments", getComments);
Router.put('/comments/:id', verifyToken, UpdateComment);
Router.get('/Posts_one_user' ,verifyToken ,GetPost_one_user)
// Replies
Router.post("/replies", verifyToken, ReplyComment);
Router.get('/posts/:postIdd/reblies', verifyToken, GetReplyComment);
console.log("GetReplyComment:", typeof GetReplyComment);


Router.get('/user/:id/posts' , GetUserprofile)
console.log("GetUserprofile:", typeof GetUserprofile);

// Search
/* Router.get('/SearchUser', verifyToken , SearchUsers); */
console.log("SearchUsers:", typeof SearchUsers);
Router.get('/My_User_Post' , verifyToken,GetMyPosts)
console.log("GetMyPosts:", typeof GetMyPosts);
// SendMessage 
Router.post('/messages' ,verifyToken,SendMessageprsone )
console.log("🔥 GETMESSAGE ROUTE LOADED");
 Router.post("/getmessage",verifyToken, GetMessages) 
 ////FrindesRequest //

Router.post('/Lougut', verifyToken, logoutUser);
console.log("LOGOUT ROUTE LOADED");
console.log("SearchFrindes:", typeof SearchFrindes); 
Router.post("/SendFriendRequest" , verifyToken ,SendFriendRequestQ)   ///// ارسال طلب صداقة 
Router.post("/getmessage",verifyToken, GetMessages) 
Router.get('/GetRequiest', verifyToken,GetFrindesRequest)
Router.get('/GetUserSuggestions', verifyToken, SuggestionsFriends)
Router.get('/ResultuserFrindes' ,verifyToken , SearchFrindes)
Router.post('/AccptedRequestFrineds' ,verifyToken,AccptedRequestFrineds)
Router.get('/GetFrindesAll' ,verifyToken, GetJustFrinedAll)
Router.get('/GetFrindesContact/:id' ,verifyToken , GetFrindesContacts )
Router.get('/Status' ,verifyToken, Status_Online_Offline)
module.exports = Router; // ✅ export واحد فقط