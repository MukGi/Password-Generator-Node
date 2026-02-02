import mongoose from "mongoose";

const PasswordSchema = mongoose.Schema(
    {
        password:{
            type: String,
            required:[true, 'You had better enter a password']
        }
    },
    {
        timestamps: true
    }
)

const PasswordGen =  mongoose.model('Password',PasswordSchema )

export default PasswordGen;