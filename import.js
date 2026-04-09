use Blog


db.users.insertMany([
{username:"admin",firstName:"Admin",lastName:"Root",email:"admin@mail.com",password:"123"},
{username:"john123",firstName:"John",lastName:"Doe",email:"john@mail.com",password:"123"},
{username:"anna99",firstName:"Anna",lastName:"Smith",email:"anna@mail.com",password:"123"},
{username:"guest1",firstName:"Guest",lastName:"User",email:"guest@mail.com",password:"123"},
{username:"mikeX",firstName:"Mike",lastName:"Brown",email:"mike@mail.com",password:"123"}
])

db.entries.insertMany([
{
title:"Trip to Italy",
author:{username:"john123",lastName:"Doe"},
category:"Travel",
description:"Italy trip",
creationDate:new Date(),
editDates:[],
impressionCount:NumberLong(10),
content:{
text:"Italy is amazing",
links:["https://rome.com"],
images:["BASE64IMG1","BASE64IMG2"]
},
commentsAllowed:true
},
{
title:"Tech Trends 2026",
author:{username:"admin",lastName:"Root"},
category:"Tech",
description:"Future tech",
creationDate:new Date(),
editDates:[],
impressionCount:NumberLong(5),
content:{
text:"AI is everywhere",
links:[],
images:[]
},
commentsAllowed:true
},
{
title:"Healthy Living Tips",
author:{username:"anna99",lastName:"Smith"},
category:"Lifestyle",
description:"Health tips",
creationDate:new Date(),
editDates:[],
impressionCount:NumberLong(8),
content:{
text:"Drink water and exercise",
links:["https://health.com"],
images:["BASE64IMG3"]
},
commentsAllowed:true
},
{
title:"Backpacking Europe",
author:{username:"mikeX",lastName:"Brown"},
category:"Travel",
description:"Budget travel",
creationDate:new Date(),
editDates:[],
impressionCount:NumberLong(15),
content:{
text:"Cheap travel tips",
links:[],
images:["BASE64IMG4","BASE64IMG5"]
},
commentsAllowed:false
},
{
title:"JavaScript Basics",
author:{username:"john123",lastName:"Doe"},
category:"Tech",
description:"Learn JS",
creationDate:new Date(),
editDates:[],
impressionCount:NumberLong(20),
content:{
text:"JS is a programming language",
links:["https://js.com"],
images:[]
},
commentsAllowed:true
}
])


let entry1 = db.entries.findOne({ title: "Trip to Italy" });
let entry2 = db.entries.findOne({ title: "Tech Trends 2026" });

if (!entry1 || !entry2) {
  print("Entries not found. Check titles!");
} else {

  db.comments.insertMany([
    {
      entryId: entry1._id,
      username: "anna99",
      text: "Nice!",
      createdAt: new Date()
    },
    {
      entryId: entry1._id,
      username: "mikeX",
      text: "Cool!",
      createdAt: new Date()
    },
    {
      entryId: entry2._id,
      username: "john123",
      text: "Interesting!",
      createdAt: new Date()
    },
    {
      entryId: entry2._id,
      username: "guest1",
      text: "Thanks!",
      createdAt: new Date()
    }
  ]);

  print("Comments inserted successfully!");
}