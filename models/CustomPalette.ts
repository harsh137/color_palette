import mongoose, { Schema, model, models } from 'mongoose';

const CustomPaletteSchema = new Schema({
    id: {
        type: String,
        unique: true,
        required: true,
    },
    colors: {
        type: [String],
        required: true,
        // Validation: ensures 4 hex codes
        validate: [
            (val: string[]) => val.length === 4,
            '{PATH} needs exactly 4 colors'
        ]
    },
    likes: {
        type: Number,
        default: 0
    },
    date: {
        type: String, // Storing as string to match "Just now", etc. or Date object
        default: 'Just now'
    },
    tags: {
        type: [String],
        default: ['Custom']
    },
    isCustom: {
        type: Boolean,
        default: true
    },
    creatorId: {
        type: String, // Stores email or user ID
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
}, { timestamps: true });

const CustomPalette = models.CustomPalette || model('CustomPalette', CustomPaletteSchema);

export default CustomPalette;
