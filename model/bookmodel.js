const path = require('path');
const fs= require('fs');

const p = path.join(path.dirname(require.main.filename),'data','book.json');

const bookData = (cb)=>{
    fs.readFile(p,(err,Filecontaint)=>{
        if(err){
            cb([]);
        }else{
            cb(JSON.parse(Filecontaint));
        }
    });
}

module.exports = class BookModel{
    constructor(title){
        this.title= title;
    }

    save(){
        bookData((data)=>{
            data.push(this);
            fs.writeFile(p, JSON.stringify(data),err=>{
                if(err){
                    console.error(err);
                }
            });
        });
    }

    static fetchAll(cb){
        bookData(cb);
    }


}