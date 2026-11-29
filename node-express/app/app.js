const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 3000;
const filePath = path.join(__dirname,'public','Index.html')
const helmet = require('helmet');


//security: add keys and digital certificates
app.use(helmet());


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
const filepath = path.join(__dirname,'public','Submission.json')

app.post("/contact", (req,res)=>{
    console.log(req.body);
    if (/\d/.test(req.body.name)){
        return res.status(400).json({error: "Names should not have numbers"});

    }
    const formdata = {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    };
    fs.writeFileSync(filepath,JSON.stringify(formdata,null,2),'utf8');
    res.json({redirect: '/Sign-Up'});
   
});
app.get('/Sign-Up',(req,res)=>{
    console.log("hello");
    const data = JSON.parse(fs.readFileSync(filepath,'utf8'));
    res.render('Sign-Up', {name: data.name , email: data.email , message: data.message});

})
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});