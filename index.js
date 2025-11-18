import { MongoClient } from "mongodb";
const url = "mongodb+srv://khemrajsaud56_db_user:WXwgOICD9XRqzraa@cluster0.xu0qm0s.mongodb.net/?appName=Cluster0";
const database = "college";
const collection = "students";
const client = new MongoClient(url);
client.connect().then(()=>{
    console.log(".....connect........");
    
})


async function dbConnection(){
    const db = client.db(database);
    const collectResult = db.collection(collection);
    const result = await collectResult.find().toArray();
    console.log(result);
    

}
dbConnection()