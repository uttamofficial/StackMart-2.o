import { MongoClient } from 'mongodb';
console.log('Testing MongoDB Atlas connection...');
const uri = 'mongodb+srv://raunakgyan38_db_user5:Raunak123@cluster69.cppsvzn.mongodb.net/ecommerce-store?retryWrites=true';
const client = new MongoClient(uri);
async function run() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await client.connect();
    console.log('Connected to MongoDB Atlas!');
    const databases = await client.db().admin().listDatabases();
    console.log('Databases:', databases.databases.map(db => db.name).join(', '));
  } catch (err) {
    console.error('Connection error:', err);
  } finally {
    await client.close();
    process.exit(0);
  }
}
run().catch(console.dir);
