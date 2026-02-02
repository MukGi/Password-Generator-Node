import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import passRoute from './Router/password.routes.js'
import DB_Connect from './DB/DB_Connection.js'

const app = express()
const PORT = process.env.PORT

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173'
}))


DB_Connect()

app.use('/api', passRoute)


app.listen(PORT,()=>{
    console.log(`Server active on http://localhost:${PORT}`)
})