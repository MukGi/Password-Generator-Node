import mongoose from "mongoose"
import 'dotenv/config'

const URL = process.env.URL

const DB_Connect = async () => {
    try {
        await mongoose.connect(URL)
        .then(console.log("successfully connected "))
    } catch (e) {
        console.log(`Connection failed: ${e}`)
    }
}

export default DB_Connect;
