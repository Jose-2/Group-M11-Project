const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 3000;
const filepath = path.join(__dirname,'public','Submission.json');
const helmet = require('helmet');



app.use(helmet());


app.set('view engine', 'ejs');

// Allow the server to process JSON requests
app.use(express.json({ limit: '10kb' }));

app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: '10kb' }))
app.use(express.static('public'));

/*
        HOMEPAGE ROUTE
*/
app.get('/', (req, res, next) => {
    res.sendFile('Index.html', { root: __dirname + "/public" }, (err)=>{
        
    // Pass any file errors to the error handler
    if (err) {
        next(err);
    }
    })

});


/*
        CONTACT FORM SUBMISSION
*/

app.post("/contact", (req,res)=>{

    const formdata = {
        name: req.body.name,
        email: req.body.email,
        message: req.body.message
    };
    fs.writeFileSync(filepath,JSON.stringify(formdata,null,2),'utf8');
    res.json({redirect: '/Sign-Up'});
   
});

/*
        SIGN-UP CONFIRMATION PAGE
*/
// Display the submitted information using an EJS template
app.get('/Sign-Up',(req,res)=>{
    console.log("hello");
    const data = JSON.parse(fs.readFileSync(filepath,'utf8'));
    res.render('Sign-Up', {name: data.name , email: data.email , message: data.message});

})

/*
        SERVER START
*/
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
