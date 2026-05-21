import mongoose, {Document, Schema} from "mongoose";

export interface IUser extends Document {
    name: string,
    email: string,
    role: string,
    image: string
}

const schema: Schema<IUser> = new Schema({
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
},

{
    timestamps: true
}

);
const User = mongoose.model<IUser>("User", schema);
export default User;