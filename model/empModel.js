const mongoose = require('mongoose');
const empSchema=mongoose.connect({
    name:{
        type:String,
        required:true
    },
    salary:{
        type:Number,
        min:12000,
        max:210000,
        required:true
    },
    dept:{
        type:{
            type:String ,
            enum:["IT","Sale","HR"],
            required:true,
        }
   } },{timestamps:true})
   const empModel=mongoose.model("emp",empSchema)
   module.exports=empModel