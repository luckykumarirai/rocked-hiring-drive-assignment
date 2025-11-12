const db = require("../../db");

exports.getLeaderBoard = (req, res) =>{

    // get all users 
    const {name, gender, department, page=1, limit=10} = req.query;
    const params =[];
    let sql = "SELECT * FROM users WHERE 1=1";

    // enable search query on basis of name, gender, deparment
    if(name)
    {
        sql+="AND name LIKE ?"; params.push(`%{name}%`);
    }

    if(gender)
    {
        sql+="AND gender=?"; params.push(gender);
    }

    if(department)
    {
        sql+="AND department=?"; params.push(department);
    }

    // sort by total start 

    sql+= " ORDER BY total_stars DESC LIMIT ? OFFSET ?";

    params.push(Number(limit), (Number(page)-1) *Number(limit));

    console.log(sql);
    

    db.query(sql,params,(err, results)=>{
        if(err)
        {
            return res.status(500).json({
                    success: false,
                    message: err.message
            });
        }

        const ranked = results.map((u, ind) =>({
            ...u,
            rank: ind+1
        }));

        return res.status(200).json({
            users: ranked
        });
    })
}