const mongoose = require('mongoose');


main().then(()=>{console.log("connection successful");})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const booksSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:[1,"price is too low for amazon"],
    },
    discount:{
        type:Number,
        default:0
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"],
    },
    genre:[String]
});
const Book=mongoose.model("Book",booksSchema);

Book.findByIdAndUpdate('68f8cccec883a5dc90a41cc8',{price:-500},{runValidators:true})
.then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err.errors.price.properties.message);
});

// let book1=new Book({
//     title:"Marvel Comics V2",
//     // author:"Harper Lee",
//     price:"600",
//     genre:["comics","superheroes","fiction"]
// });
// book1
// .save()
// .then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err);
// })
