import mongoose from "mongoose";
// const MONGO_URL="mongodb://localhost:27017/expenseCrud";
const MONGO_URL="mongodb+srv://indu39606_db_user:1234@cluster0.vnqimaf.mongodb.net/expenseCrud";
const connectDb=async()=>{
    try {
        await mongoose.connect(MONGO_URL);
        console.log("MongoDb connected");
    } catch (error) {
        console.log(error); 
    }
};
export default connectDb;
