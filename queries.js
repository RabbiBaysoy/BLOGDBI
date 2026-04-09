db.users.find({username:"john123", password:"123"})
db.entries.find({"author.username":"john123"})
db.entries.find({"content.extraField": {$exists:false}})
db.entries.find({"content.images.1": {$exists:true}})
db.entries.find({"content.images.0": {$exists:true}})
db.entries.find({
$and:[
  {$or:[
    {"author.lastName":"Doe"},
    {"author.username":"admin"}
  ]},
  {"author.username":{$ne:"Guest"}}
]
})
db.entries.find({
  $expr: {$regexMatch: {input:"$content.text", regex:"$title"}}
})
db.users.find().sort({username:1})
db.entries.find().sort({creationDate:-1}).limit(2)
db.entries.find().sort({creationDate:1}).skip(1).limit(1)
db.entries.find({
creationDate: {$gte: new Date(Date.now()-7*24*60*60*1000)},
"content.links.0": {$exists:true}
})
db.comments.aggregate([
{
  $lookup:{
    from:"entries",
    localField:"entryId",
    foreignField:"_id",
    as:"entry"
  }
},
{$unwind:"$entry"},
{$match:{"entry.author.username":"john123"}},
{$sort:{createdAt:-1}},
{$limit:2}
])
