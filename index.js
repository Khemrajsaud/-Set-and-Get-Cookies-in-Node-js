import express from "express";

const app = express();

app.use(express.urlencoded({extended:true}))

app.set("view engine", "ejs")

app.get("/login", (req,res)=>{
    res.render("login")
})

app.post("/profile", (req,res)=>{
    res.setHeader('set-cookie', "login=true")
    res.setHeader('set-cookie', "name="+req.body.name)
    res.render("profile")
})
app.get("/", (req,res)=>{

    let cookieData = req.get('cookie')
    cookieData = cookieData.split(";")
     cookieData = cookieData[1].split("=")
    console.log(cookieData);
    
    res.render('home', {name:cookieData[1]})
})
app.listen(3200);