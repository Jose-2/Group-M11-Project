const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();
const port = 3000;
const filepath = path.join(__dirname, 'public', 'submission.json');
const helmet = require('helmet');


app.use(helmet());


app.set('view engine', 'ejs');

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }))
app.use(express.static('public'));

/*
        HOMEPAGE ROUTE
*/
app.get('/', (req, res, next) => {
    res.sendFile('index.html', { root: __dirname + "/public" }, (err) => {

        // Pass any file errors to the error handler
        if (err) {
            next(err);
        }
    })

});


/*
        CONTACT FORM SUBMISSION
*/

app.post("/contact", (req, res) => {
    if (req.yes){
         const formdata = {
        name: req.body.name,
        lastName: req.body.lastName,
        email: req.body.email,
        message: req.body.message,
        yes: req.body.yes,
        no: req.body.no,
        };
    }
    else{
        const formdata = {
            name: req.body.name,
            lastName: req.body.lastName,
            email: req.body.email,
            message: req.body.message,
            yes: req.body.yes,
            no: req.body.no,
        };
    }
    fs.writeFileSync(filepath, JSON.stringify(formdata, null, 2), 'utf8');
    res.json({ redirect: '/signup' });

});

/*
        SIGN-UP CONFIRMATION PAGE
*/
// Display the submitted information using an EJS template
app.get('/signup', (req, res) => {
    console.log("hello");
    const data = JSON.parse(fs.readFileSync(filepath, 'utf8'));
    if (data.yes){
         res.render('signup', { name: data.name, lastName: data.lastName,email: data.email, message: data.message ,yes: data.yes});
    }
    else{
        res.render('signup', { name: data.name, lastName: data.lastName,email: data.email, message: data.message });
    }

})

/*
        SERVER START
*/
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
