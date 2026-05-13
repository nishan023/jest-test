const User = require("../models/user.model");

const getUsers = () => {
    return [
        { id: 1, name: "Nishan" },
        { id: 2, name: "Roman" }
    ];
};

const createUser = async (userData) => {
    const user = await User.create(userData);
    return user;
};

const calculateTotal = (price, tax) => {
    return price + tax;
};


module.exports = { getUsers, createUser, calculateTotal };
