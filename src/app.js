const express = require("express");
const app = express();
const connectdb = require("./config/database");
const User = require("./models/user");
const { ReturnDocument } = require("mongodb");
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");


app.use(express.json());


app.post("/signup", async(req, res) =>{
    //Creatiing a new instance of the User model from the model folder
    try {
        //validation od data
        validateSignUpData(req);

        const {password} = req.body;

        // Encrypt the password
        const passwordHash = await bcrypt.hash(password, 10);


        const user = new User(req.body);




        await user.save();
        res.send("DATA send  sucessfully!");
    }
    catch (err){
        res.status(404).send("Error saving the User" + err.message);
    }
});

app.post("/login", async(req, res) =>{
    try{
        const{emailId, password} = req.body;

        const user = await User.findOne({emailId: emailId});
        if(!user){
            throw new Error("Email id is not valid")
        }


        const isPasswordValid = await bcrypt.compare(password)

        if(isPasswordValid){
            res.send("Login Successfull");
        }
        else{
            throw new Error("Password id not correct");
        }
    }
    catch{ 
        res.status(400).send("Error" + err.message);

    }
});
//Get user by email
app.get("/user", async (req, res) =>{
    const userEmail = req.body.emailId;

    try{
        const users = await User.find({emailId: userEmail});
        if(users.length === 0){
            res.status(404).send("User not Found")
        }
        else{
            res.send(users)
        }
    }
    catch (err){
        res.status(400).send("Something went wrong Please try again");
    }
});

//Feed Api - Get /feed - get all the users from the database
app.get("/feed", async(req, res) => {
     try{
        const users = await User.find({});
        res.send(users);
     }
     catch(err){
        res.status(400).send("Something went wrong")

     }
});

// Delete a user from the database
app.delete("/user", async(req, res) => {
    const userId = req.body.userId

    try{
        const user = await User.findByIdAndDelete(userId);
        res.send("deleyed succesfully")
 
    }
    catch(err){
        res.status(400).send("Somthing went wrong");
    }
})


//Update data of the user

app.patch("/user", async (req, res) => {
    const userId = req.body.userId;
    const data = req.body;
    
    try {
        const AllOWED_UPDATES = [
        "photoUrl", 
        "about", 
        "gender", 
        "age",
        "skills",
    ];
    const isUpdateAllowed = Object.keys(data).every((k) =>
    AllOWED_UPDATES.includes(k));
    if(!isUpdateAllowed){
        throw new Error("Update is not allowed");
    }
        await User.findByIdAndUpdate(userId, data);
        ReturnDocument: "after",
        res.send("User updated successfully");

    }
    catch (err) {
        res.status(400).send("Something went wrong");
    }
});


// Update data of the user
connectdb()
.then(() =>{
    console.log("db connected");
    app.listen(3000,() => {
    console.log("Server Running on 3000 port ")
}); 
}).catch((err) => {
    console.error("DB not connected ")
});
