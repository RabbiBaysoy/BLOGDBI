const express = require('express');
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

let db;

async function start() {
    await client.connect();
    db = client.db("blogDB");
    console.log("Connected to MongoDB");
}
start();


// ✅ GET all entries
app.get('/entries', async (req, res) => {
    const entries = await db.collection('entries').find().toArray();
    res.json(entries);
});


// ✅ ADD new entry
app.post('/entries', async (req, res) => {
    const entry = req.body;

    entry.creationDate = new Date();
    entry.editDates = [];
    entry.impressionCount = 0;

    await db.collection('entries').insertOne(entry);
    res.send("Entry added!");
});


app.listen(3000, () => console.log("Server running on http://localhost:3000"));