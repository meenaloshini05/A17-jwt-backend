const express = require("express");
const dbConnection = require("./config/dbconnection");
const User = require("./model/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Product = require("./model/Product");
const cors = require("cors");
const authMiddleware = require("./middleware/authMiddleware");


const app = express();
const port = 8081;

app.use(express.json());
app.use(cors());

const jwt_key = "EntriFullstackdeveloper";

app.post("/products/add", authMiddleware(["admin"]), async(req, res) => {
    try{
        const newProduct = await Product.create(req.body);
        res.status(201).json({message: "Product added", newProduct});
    }catch(err){
        console.error(err);        
    }
})

app.get("/products", authMiddleware(["admin"]), async (req, res) => {
    try{
        const products = await Product.find();
        res.status(200).json(products);
        // 200 - OK 
    }catch(err){
        console.error(err);        
    }
})



app.post("/auth/register", async(req, res) => {
    const{username, password, role} = req.body;
    try{

        // Check the user mail is already saved in our db or not
        const emailCheck = await User.findOne({username});
        if(emailCheck){
            return res.status(400).json({message: "User account already registered"});
        }

        // Hashing password
        const hashedPassword = await bcrypt.hash(password, 10);

        // New user registration process
        const user = new User({username, password: hashedPassword, role});
        await user.save();
        res.status(201).json({message: "User registered successfully"});
    }catch(err){
        console.error(err);        
    }
})

app.post("/auth/login", async (req, res) => {
    const{username, password} = req.body;

    try{

        // Check the username in db
        const user = await User.findOne({username});

        if(!user){
            return res.status(400).json({message: "User account not found, please register first"});
        }

        const passwordMatch = await bcrypt.compare(password, user.password)

        if(!passwordMatch){
            return res.status(400).json({message: "Password mismatch"});
        }

        // JWT Token generate
        const token = jwt.sign(
            {userId: user._id, role: user.role},
            jwt_key,
            {expiresIn: "24h"}
        );

        res.status(200).json({message: "Login successful", token});

    }catch(err){
        console.error(err);        
    }

})


dbConnection();

app.listen(port, () => {
    console.log(`Server running on ${port}`);    
});