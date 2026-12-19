const mongoose=require("mongoose");
async function ConnectionDB() {
  if (!process.env.MONGODB_URL) throw new Error("MONGODB_URL is not configured");
  const connection = await mongoose.connect(process.env.MONGODB_URL);
  console.log("Database Connected Successfully");
  return connection;
}
module.exports=ConnectionDB;