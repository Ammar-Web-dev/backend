import express from "express"

const app=express()

const students=[
    {
        id:1,
        name:"ALI",
        course:"Xyz"
    },
    {
        id:2,
        name:"Kashan",
        course:"ABC"
    },
    {
        id:3,
        name:"Abdullah",
        course:"MNO"
    },
]

app.get("/",(req,res)=>{
    try{
        res.status(200).json({
            ok: true,
            message:"All Users are Budy",
            students:students,
    })
    }
    catch (err){
        res.status(500).json({
            ok:false,
            message: err
        })
    }
    
})
app.listen(5050,()=>{
    console.log("server is running on the port 5050")
})