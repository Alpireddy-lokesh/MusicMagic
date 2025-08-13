const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const InMemoryUserStore = require('./InMemoryUserStore');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [30, 'Username cannot exceed 30 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function(email) {
        return /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email);
      },
      message: 'Please enter a valid email address'
    }
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  favorites: [{
    trackId: String,
    title: String,
    artist: String,
    album: String,
    preview: String,
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const userObject = this.toObject();
  delete userObject.password;
  return userObject;
};

// Create a wrapper that handles both MongoDB and in-memory storage
class UserModel {
  constructor() {
    this.useMongoose = mongoose.connection.readyState === 1;
    this.MongooseUser = mongoose.model('User', userSchema);
  }

  async create(userData) {
    if (this.useMongoose) {
      const user = new this.MongooseUser(userData);
      return user.save();
    } else {
      // Hash password for in-memory storage
      const salt = await bcrypt.genSalt(12);
      userData.password = await bcrypt.hash(userData.password, salt);
      return InMemoryUserStore.create(userData);
    }
  }

  async findById(id) {
    if (this.useMongoose) {
      return this.MongooseUser.findById(id);
    } else {
      return InMemoryUserStore.findById(id);
    }
  }

  async findOne(query) {
    if (this.useMongoose) {
      return this.MongooseUser.findOne(query);
    } else {
      return InMemoryUserStore.findOne(query);
    }
  }

  // Add comparePassword method for in-memory users
  async comparePassword(user, candidatePassword) {
    if (this.useMongoose) {
      return user.comparePassword(candidatePassword);
    } else {
      return bcrypt.compare(candidatePassword, user.password);
    }
  }

  // Clean user data for response
  toJSON(user) {
    const userData = { ...user };
    delete userData.password;
    return userData;
  }
}

module.exports = new UserModel();
