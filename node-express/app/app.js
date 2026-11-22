const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 3000;
const filePath = path.join(__dirname,'public','Index.html')

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.sendFile('Index.html', (err)=>{
        
    if (err)
        console.log(err);
   })

});
const filepath2 = path.join(__dirname,'public','Submission.json')

app.post("/contact", (req,res)=>{
    console.log(req.body);
    let name = req.body.name;
    let email = req.body.email;
    let message = req.body.message;
    const formdata = {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    };
    console.log("recieved",name);
    fs.writeFileSync(filepath2,JSON.stringify(formdata,null,2),'utf8');
    res.json({redirect: '/Sign-Up'});
    //res.json({email:email});
   
});
app.get('/Sign-Up',(req,res)=>{
    console.log("hello");
    const data = JSON.parse(fs.readFileSync(filepath2,'utf8'));
    console.log("retrieved",data);
    res.render('Sign-Up', {name: data.name , email: data.email , message: data.message});

})
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});