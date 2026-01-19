require('dotenv').config({quiet:true});
const path = require('path');
const express = require('express');
const notfound = require('./controller/404');
const admin = require('./routes/admin');
const home = require('./routes/shop');

const app = express();

app.use(express.urlencoded({extended: false}));
app.use(express.static(path.join(__dirname,'public')));

app.set('view engine','ejs');
app.set('views', 'views');

app.use('/admin',admin);

app.use(home);

app.use(notfound.notfound);
const port = process.env.PORT || 8000;

const server = app.listen(port,()=>{
    console.log(`server is work on ${port}`);
});

server.on('error',(err)=>{
    if(err.code == 'EADDRINUSE'){
        console.error(`port ${port} is not work`);
    }else{
        console.error(err);
    }
    process.exit(0);
});