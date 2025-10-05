import mongoose from "mongoose"; 
const uri = "mongodb+srv://raunakgyan38_db_user5:Raunak123@cluster69.cppsvzn.mongodb.net/ecommerce-store?retryWrites=true";
console.log("Testing connection to: " + uri.replace(/:([^:@]+)@/, ":****@"));
mongoose.connect(uri)
  .then(() => {
    console.log("✅ Connected successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Connection error:", err);
    process.exit(1);
  });
