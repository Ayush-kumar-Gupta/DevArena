const mongoose = require("mongoose");


const userSchema = mongoose.Schema({
    firstName :{
        type: String,
        required: true,
    },
    lastName : {
        type: String,
        required: true,
    },
    emailId: {
        type : String,
        required: true,
        unique: true,
        lowercase : true,
        
    },
    password: {
        type: String,
        required: true,
    },
    age : {
        type : Number,
        min: 19,
    },
    gender : {
        type : String,
        validate(value){
            if(!["male","female","others"].includes(value)){
                throw new Error("Gender not valid");
            }
        }
    },
    photoUrl: {
        type : String,
        default: "This is a default about of the user!",
    },
    about: {
        type: String,
        default: "Thhis is default value for user", 
    },
    skills: {
        type: [String],
    }
});


const User = mongoose.model("User", userSchema);

module.exports = User;
