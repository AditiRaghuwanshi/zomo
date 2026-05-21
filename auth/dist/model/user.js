import mongoose, { Schema } from "mongoose";
const schema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: null
    },
}, {
    timestamps: true
});
const User = mongoose.model("User", schema);
export default User;
