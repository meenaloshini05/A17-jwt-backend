const mongoose = require("mongoose");
async function dbConnection(){
    try{
       
        await mongoose.connect("mongodb+srv://meenaloshinisivakumar:meena05@product.4dqfk6x.mongodb.net/?retryWrites=true&w=majority&appName=product",
             {
                ssl: true, 
                tlsAllowInvalidCertificates: false
            }
        );
        console.log("Database connected");        
    }catch(err){
        console.error(err);        
    }
}

module.exports = dbConnection;