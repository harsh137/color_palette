import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema({
    email: {
        type: String,
        unique: true,
        required: [true, 'Email is required'],
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
    },
    image: {
        type: String,
    },
    likedPalettes: {
        type: [String], // Array of Palette IDs
        default: [],
    },
}, { timestamps: true });

const User = models.User || model('User', UserSchema);

export default User;
