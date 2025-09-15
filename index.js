const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
require('dotenv').config()




const app = express()
app.use(cors())
app.use(express.json())

const port = process.env.PORT || 3000












app.get("/", (req, res) => {
    res.send("hello i am server")
})

app.listen(port, () => {
    console.log('yes i am running on:', port)
})

// mongoDb 




const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.7hhwads.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        await client.connect();
        const coffeeCollection = client.db("coffeeDb").collection("coffees");

        app.get("/coffees", async (req, res) => {
            const result = await coffeeCollection.find().toArray()
            res.send(result)

        })
        app.get("/coffees/:id", async (req, res) => {
            const id = req.params.id
            console.log(id)
            const query = { _id: new ObjectId(id) }
            const result = await coffeeCollection.findOne(query)
            res.send(result)
        })

        app.post("/coffees", async (req, res) => {
            const data = req.body
            console.log("the coffees are:", data)
            const result = await coffeeCollection.insertOne(data);
            res.send(result)
        })

        app.put("/coffees/:id", async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const updatedForm = req.body
            const updatedDocument = {
                $set: updatedForm
            }
            const result = await coffeeCollection.updateOne(query, updatedDocument)
            res.send(result)
        })

        app.delete("/coffees/:id", async (req, res) => {
            const id = req.params.id
            const query = { _id: new ObjectId(id) }
            const result = await coffeeCollection.deleteOne(query)
            res.send(result)
        })


        //User CRUD
        const userCollection = client.db("UsersDb").collection("Users")
        app.get("/users", async (req,res)=>{
            const result = await userCollection.find().toArray()
            res.send(result)
        })

        app.post("/users", async(req, res)=>{
            const usersData = req.body
            const result = await userCollection.insertOne(usersData)
            res.send(result)
        })
        app.patch("/users", async(req,res)=>{
            // const email = req.body.email
            // const metaData = req.body.metaData
            const filter = {email: req.body.email}
            const updateDoc = {
                $set:{
                    lastSignInTime:req.body.metaData
                }
            }


            const result = await userCollection.updateOne(filter, updateDoc)
            res.send(result)
        })











        app.delete("/delete/:id", async(req, res)=>{
            const id = req.params.id
            const query = {_id: new ObjectId(id)}
            const result = await userCollection.deleteOne(query)
            res.send(result)
        })











        // Send a ping to confirm a successful connection
        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();

    }
}
run().catch(console.dir);
