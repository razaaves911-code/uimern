const mongoose = require('mongoose');
const empdb=()=>{
    mongoose.connect('mongodb://localhost:27017/empj2').then(() => {
        console.log("connected");
        
    }).catch((err) => {
        console.log(err);
        
    });
}
module.exports={empdb}