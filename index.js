const express = require('express');
const app = express();
const port = 8080;
const path = require('path');
const {v4 : uuidv4} = require('uuid');

const methodOverride = require('method-override')
app.use(methodOverride('_method'))

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.send(`Server Working well`);
});
let posts = [
    {
        id : uuidv4(),
        username : "apnacollege", 
        content : "I love coding"
    },
     {   
        id : uuidv4(),
        username : "Vivek Kumar", 
        content : "Professional and Hard Coder"
    },
     {   
        id : uuidv4(),
        username : "Fizual" ,
        content : "My Company"
    }
];
 
app.get('/posts/new', (req, res) => {
    res.render('new');
});

app.get('/posts', (req, res) => {
    res.render('index', {posts});
});

app.get("/posts/:id", (req, res) => {
    console.log(req.params);
    let {id} = req.params;
    let post = posts.find(p => id === p.id);
    res.render('show', {post});
});

app.get("/posts/:id/edit", (req, res) => {
    let {id} = req.params;
    let post = posts.find(p => id === p.id);
    res.render('edit', {post});
});

app.patch("/posts/:id", (req, res) => {
    let {id} = req.params;
    let post = posts.find(p => id === p.id);
    let newContent = req.body.content;
    post.content = newContent;
    res.redirect('/posts');
});


app.post('/posts', (req, res) => {
    let {username , content} = req.body;
    let id = uuidv4();
    posts.push({username, content , id});
    console.log("Post Added Successfully");
   // res.send("Post Added Successfully");
    res.redirect('/posts');
});

app.delete("/posts/:id", (req, res) => {
    let {id} = req.params;
    posts = posts.filter(p => p.id !== id);
    res.redirect('/posts');
});

app.listen(port , () => {
    console.log(`listening on port ${port}`);
})