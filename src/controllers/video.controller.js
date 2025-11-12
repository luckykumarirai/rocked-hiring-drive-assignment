const db = require("../../db");

exports.getVideoDetails = (req, res) => {

    const {video_id} = req.params;

    if(!video_id || isNaN(Number(video_id)))
    {
        return res.status(400). json({
            success: false,
            message:  "Inavlid or missing video_id!"
        });
    }    

    // fetch video from database

    db.query("SELECT * FROM videos where id=?",[video_id],(err, result) =>{
            if(err){
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }
            if(result.length==0)
            {
                return res.status(404).json({
                    success: false,
                    message:  "Video not found!"
                });
            }
            return res.status(200).json({
                    success: true,
                    id: result[0].id,
                    title: result[0].title,
                    description: result[0].description,
                    url: result[0].url
            });
    });
};

exports.submitVideo = async (req, res) => {

    // take email from header
    // try{
    const email = req.headers['x-user-email'];

    //console.log(email, req.body.video_id);
    
    const {video_id }= req.body;
    

    // validation 
    if(!email)
    {
        return res.status(400). json({
            success: false,
            message:  "email is missing in header!"
        });
    }
    if(!video_id)
    {
         return res.status(400). json({
            success: false,
            message:  "Inavlid or missing video_id!"
        });
    }
    console.log(video_id);
    

    // check in db with this email use exis or not 

    const [record] =  db.query("SELECT * FROM users WHERE email=?",[email]);
    
    //if user does not exist in db 
    if(record.length===0)
    {
        return res.status(404). json({
            success: false,
            message:  "user not found to update his video and start!"
        });
    }

    // insert into databse 
    const user_id = record[0].id;
    console.log(user_id);
    
    const [result]= db.query("INSERT INTO user_videos (user_id, video_id) values(?,?)", [user_id,video_id]);

    // Update star - 20 starts once  video finish
    db.query("UPDATE users SET total_start = total_star + 20 WHERE id=?", [user_id],(error)=>{
        if(error)
        {
            return res.status(500).json({
                    success: false,
                    message: err.message
            });
        }
        return res.status(200). json({
            success: true,
            message:  "video watch recorded successfully, you got 20 stars!",
            startAdded: 20,
        });
    }); 
// }
// catch(error)
// {
//     console.log(error);
//     return res.status(500). json({
//             success: False,
//             message:  error,
//     });  
// }
};