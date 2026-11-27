const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const driverSchema = new mongoose.Schema({
    fullname : {
        firstname : {
            type : String,
            required : [true, 'First name is required'],
            minlength : [3, 'Firstname should be atleast three character long.'],
        },
        lastname : {
            type : String,
            minlength : [3, 'Lastname should be atleast three character long.'],
        }
    },
    email : {
        type : String,
        unique : true,
        required : [true, 'Email is required'],
        lowercase : true,
        match : [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
    },
    password : {
        type : String,
        required : true,
        minLength : [8, 'Password must be atleast 8 character'],
        select : false
    },
    socketId : {
        type : String,
    },
    status : {
        type : String,
        enum : ['online', 'offline'],
        default : 'offline'
    },
    vehicle : {
        color : {
            type : String,
            required : true,
            minLength : [3, 'Color must be atleast three characters long'],
        },
        plate : {
            type : String,
            required : [true, 'Plate must be atleast three characters long'],
        },
        capacity : {
            type : Number,
            required : true,
            min : [1, 'Capacity must be at least 1']
        },
        vehicleType : {
            type : String,
            required : true,
            enum : ['car', 'auto', 'motorcycle'],
        }
    },
    location : {
        lat : {
            type : Number,
        },
        lng : {
            type : Number,
        }
    }
})


driverSchema.methods.generateAuthToken = async function () {
    const token = jwt.sign( {_id : this._id}, process.env.JWT_SECRET, { expiresIn : '24h'})
    return token
}

driverSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}

driverSchema.statics.hashedPassword = async function (password) {
    return await bcrypt.hash(password, 10)
}

const driverModel = mongoose.model('driver', driverSchema)

module.exports = driverModel

