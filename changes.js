
db.entries.deleteMany({})
db.comments.deleteMany({})

db.entries.updateOne(
  { title: "Trip to Italy" },
  { $set: { "author.username": "mikeX" } }
)

let newest = db.entries.findOne({}, { sort: { creationDate: -1 } })

if (newest) {
  db.entries.updateOne(
    { _id: newest._id },
    { $set: { hashtag: "#travel" } }
  )
}

db.entries.updateMany(
  { category: "Tech" },
  { $set: { category: "Technology" } }
)

db.entries.updateOne(
  { title: "New Blog" },
  {
    $set: {
      description: "Updated",
      creationDate: new Date(),
      author: { username: "admin", lastName: "Root" }
    }
  },
  { upsert: true }
)


let entry = db.entries.findOne({ title: "Trip to Italy" })

if (entry) {
  db.comments.deleteMany({ entryId: entry._id })
  db.entries.deleteOne({ _id: entry._id })
}