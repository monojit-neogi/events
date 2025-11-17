import mongoose from "mongoose";
const url = process.env.DATABASE_URL;

const startDB = async () => {
  try {
    

    const connection = await mongoose.connect(url)
    console.log("database connected")
    
    return connection;
  } catch (error) {
      console.log("erre",error)
  }
};

export default startDB;
