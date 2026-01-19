const bookS= require('../model/bookmodel');

exports.postproduct=(req, res)=>{
    const bookTitle= req.body.bookname;
    const book = new bookS(bookTitle);
    book.save();
    res.redirect('/');
};

exports.getproduct=(req, res)=>{
    res.render('add-product',{pageTitle:"Show All product"});
};

exports.fetchproduct=(req, res)=>{
    bookS.fetchAll(data=>{
        res.render('showall', {pageTitle:"Products", prods:data});
    });
};