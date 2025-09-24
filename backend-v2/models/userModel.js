const mongoose = require('mongoose')
// const bcrypt = require('bcryptjs')
// const validator = require('validator')

const Schema = mongoose.Schema

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  }
})

// static signup method
// userSchema.statics.signup = async function(email, password) {

//   // validation
//   if (!email || !password) {
//     throw Error('All fields must be filled')
//   }
//   if (!validator.isEmail(email)) {
//     throw Error('Email not valid')
//   }
//   if (!validator.isStrongPassword(password)) {
//     throw Error('Password not strong enough')
//   }

//   const exists = await this.findOne({ email })

//   if (exists) {
//     throw Error('Email already in use')
//   }

//   const salt = await bcrypt.genSalt(10)
//   const hash = await bcrypt.hash(password, salt)

//   const user = await this.create({ email, password: hash })

//   return user
// }

// static login method
// userSchema.statics.login = async function(email, password) {

//   if (!email || !password) {
//     throw Error('All fields must be filled')
//   }

//   const user = await this.findOne({ email })
//   if (!user) {
//     throw Error('Incorrect email')
//   }

//   const match = await bcrypt.compare(password, user.password)
//   if (!match) {
//     throw Error('Incorrect password')
//   }

//   return user
// }




// The purpose userSchema.statics.login in userModel.js:
//   - Checking that there are no empty strings / data 
//   - Handles user authentication, check that email is correct as well as password


// "this" is used when defining statin method in schema. User.findOne() can't be used inside the User schema since it's not defined there yet.

// BCRYPT is part of the logick to classify and the logick part  of user handling is in controller. Model has only the formation or schema and structure.
// in our project we have only the chema and structure in the models
module.exports = mongoose.model('User', userSchema)