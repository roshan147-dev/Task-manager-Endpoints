// const { MongoClient } = require('mongodb')

// const connectionURL = 'mongodb://127.0.0.1:27017'
// const databaseName = 'task-manager'

// async function connectDB() {
//     try {
//         const client = new MongoClient(connectionURL)
//         await client.connect()

//         console.log('Connected successfully to MongoDB!')

//         const db = client.db(databaseName)

//         const result = await db.collection('users').insertOne({
//             name: 'Aman',
//             age: 22
//         })

//         console.log('Insert result:', result)

//         await client.close()
//     } catch (error) {
//         console.log('Unable to connect to database!', error)
//     }
// }

// connectDB()
