import PasswordGen from '../Model/password.model.js'

const createPassword = async (req,res) => {
    try {
        const pass = req.body
        const newPass =  await PasswordGen.create(pass)
        res.status(200).json({success: true, data: newPass})
    } catch (e) {
        res.status(500).json(`Error: ${e}`)
    }
}

const getPassword = async (req,res) => {
    try {
        const readPass = await PasswordGen.find({})
        res.status(200).json({success: true, data: readPass})
       
    } catch (e) {
        res.status(500).json({success: false, message:`Error: ${e}`})
    }
}

export default {
    createPassword,
    getPassword
}  