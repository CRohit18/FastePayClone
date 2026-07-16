"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SuperAdmin = void 0;
var mongoose_1 = require("mongoose");
var superAdminSchema = new mongoose_1.Schema({
    fullName: { type: String, required: true, trim: true },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: { type: String, required: true },
}, {
    timestamps: true,
    toJSON: {
        transform: function (_, ret) {
            delete ret.password;
            delete ret.__v;
            return ret;
        },
    },
});
exports.SuperAdmin = (0, mongoose_1.model)("SuperAdmin", superAdminSchema);
