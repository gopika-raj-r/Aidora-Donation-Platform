const mongoose = require("mongoose");

const loginSchema = mongoose.Schema({
    email: {type:String, required: true},
    password: {type:String, required: true},
    usertype: { type: Number, required: true },
    userstatus: { type: Number, default: 0 }, // 0: Pending, 1: Active
    createdAt: { type: Date, default: Date.now() },
})
const auth = mongoose.model("Auth", loginSchema);


module.exports = {auth};