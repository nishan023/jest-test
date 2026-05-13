// Mongoose User Model Example (assuming mongoose is used)
// For simplicity, we are not using a real database here.
// This is just a placeholder.

// const mongoose = require('mongoose');
// const { Schema } = mongoose;

// const userSchema = new Schema({
//   name: String,
//   email: String,
// });

// const User = mongoose.model('User', userSchema);

// module.exports = User;

// Mock User model for testing without a database
const users = [];
let id = 1;

const User = {
    create: async (userData) => {
        const newUser = { id: id++, ...userData };
        users.push(newUser);
        return newUser;
    },
    find: async () => {
        return users;
    }
};

module.exports = User;
