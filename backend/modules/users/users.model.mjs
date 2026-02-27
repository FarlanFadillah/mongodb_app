import mongoose from "mongoose";

const schema = new mongoose.Schema({
    _id: {
        type: String,
        required: true,
    },
    first_name: {
        type: String,
        required: true,
    },
    last_name: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: false,
    },
    hash: {
        type: String,
        required: true,
    },
});

const userModel = mongoose.model("users", schema);

export default userModel;
