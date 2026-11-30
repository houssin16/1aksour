// project_root/Controllers/commentController.js
const Comment = require("../Models/CommentsModel");
const Post    = require('../Models/PostsModel')
const addComment = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    const comment = await Comment.create({
      postId: id,
      userId: req.user.id,
      text
    });

    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getComments = async (req, res) => {
  try {
    const { id } = req.params;

    const comments = await Comment.find({ postId: id })
      .populate("userId", "name avatar")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (err) {
    res.status(500).json({message:err.message});
  }
};
const Deletecommentee= async (req, res) => {

 
 try{ 
     const commentId = req.params.id 
     const CommentIsFind  = await Comment.findById(commentId) 
    if(!CommentIsFind) return res.status(404).json({message : "التعليق غير موجود"}) 
     const postId   = CommentIsFind.postId 
     const Who_Is_Send_Request = req.user.id 
     const His_Post = await Post.findById(postId) 
     if(!His_Post)return res.json({
      message : '"التعليق غير موجود او المنشور غير موجود'
     })
     
     const id_post  = His_Post.userId  //// هنا جلبنا المعرف المستخدم صاحب المنشولر الدي علقنا عليه 
     const userIdComment = CommentIsFind.userId ////معرف  المستخدم صاحب التعليق 

     if (Who_Is_Send_Request.toString() === userIdComment.toString() ||  Who_Is_Send_Request.toString() === id_post.toString()){
           await Comment.findByIdAndDelete(commentId)
          res.status(200).json({message: "تم حذف التعليق بنجاح"})

     }else{
          return res.status(404).json({message : "لايسمح لك بحدف وشكراا"})
     }
     }catch(err){
      res.status(500).json({ message: err.message }); 
      console.log(err)
 }
}

module.exports = { addComment, getComments ,Deletecommentee};