import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: {
        type: String,
        required: function () {
            return !this.googleId;
        },
    },
    role: { type: String },
    experience: { type: String },
    googleId: { type: String, unique: true, sparse: true },
    photo: { type: String },

});

export default mongoose.model("User", userSchema);