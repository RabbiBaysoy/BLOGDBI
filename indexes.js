db.users.createIndex({username:1},{unique:true})

db.entries.createIndex(
{title:1,"author.username":1},
{unique:true}
)