import mongoose from "mongoose";
import bcrypt from "bcrypt"
import {collectionSchema} from "./CollectionModel.js"

const Schema = mongoose.Schema

const userSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isLoggedIn: {
    type: Boolean,
    default: false
  },
  token: {
    type: String,
    default: null
  },
  refreshToken: {
    type: String,
    default: null
  },
  otp: {
    type: String,
    default: null
  },
  otpExpiry: {
    type: Date,
    default: null
  },
  roles: {
    type: [String],
    default: ["User"],
    required: true
  },
  active: {
    type: Boolean,
    default: true,
  },
  collections: {
    type: [collectionSchema],
    default: [
      {
        name: "Favorites",
        books: []
      }
    ]
  },
  readingProgress: [
    {
      bookId: { type: mongoose.Schema.Types.ObjectId, ref: "Book" },
      lastPage: { type: Number, default: 1 },
      updatedAt: { type: Date, default: Date.now },
    },
  ],

},
  { timestamps: true }
);


//static sign up 
userSchema.statics.signup = async function (name, email, password, roles) {

  // Check if email already exists
  const existingUser = await this.findOne({ email });
  if (existingUser) {
    const error = new Error('email_in_use');
    error.code = 'email_in_use';
    throw error;
  }

  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt)


  const userData = { name, email, password: hash };
  if (roles && roles.length) {
    userData.roles = roles;
  }

  const user = await this.create(userData)

  return user;
}

//static login  
userSchema.statics.login = async function (email, password) {

  if (!email || !password) {
    throw Error("All field must be filled")
  }
  const user = await this.findOne({ email })

  if (!user) {
    throw Error('Incorrect email or password')
  }

  const match = await bcrypt.compare(password, user.password)
  if (!match) {
    throw Error('incorrect email or password')
  }

  return user
}

const User = mongoose.model("User", userSchema);

export default User;




