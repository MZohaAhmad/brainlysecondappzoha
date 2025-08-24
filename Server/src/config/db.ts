import mongoose from "mongoose"

const dbConnect = ()=>{
  const dbUri = process.env.MONGODB_URI || process.env.DBurl || "mongodb://localhost:27017/mydatabase";
  mongoose.connect(dbUri).then(()=>{
    console.log("Connected Successfully")
  }).catch((err)=>{
    console.log("Something Wrong",err)
  })
}

export default dbConnect