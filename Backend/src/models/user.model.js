const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    fullname : {
        firstname : {
            type : String,
            required : [true, "First name is required."],
            minLength : [3, "Atleast of three character."],
        },
        lastname : {
            type : String,
            minLength : [3, "Atleast of three character."],
        }
    },
    email : {
        type : String,
        required : [true, "email is required."],
        unique : [true, "email is already present."],
        minLength : [5, "email is too short."],
    },
    password : {
        type : String,
        required : [true, "password is required."],
        minLength : [8, 'Password must be atleast 8 character'],
        select : false, 
    },
    socketId : {
        type : String,
    }

})

userSchema.methods.generateAuthToken = function () {
    const token = jwt.sign({_id : this._id}, process.env.JWT_SECRET, { expiresIn : '24h'})
    return token
}

userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.statics.hashPassword = async function(password) {
    return await bcrypt.hash(password, 10)
}

const userModel = mongoose.model('user', userSchema)

module.exports = userModel

