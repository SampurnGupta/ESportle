let mongoose = require('mongoose')
let URI = process.env.MONGO_URI || "mongodb://localhost:27017/ESportle"

let connectdb = async () => {
    try {
        let con = await mongoose.connect(URI, {
            useUnifiedTopology: true,
            useNewUrlParser: true
        })
        console.log(`Connected to ${URI}`)
    }
    catch (err) {
        console.log(err)
    }
}

// connectdb()
module.exports = connectdb