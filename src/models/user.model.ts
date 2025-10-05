import mongoose, { Document, Mongoose, Schema } from "mongoose";
import { comparePassword, hashPassword } from "../utils/bcrypt";

export interface UserDoc extends Document {
  name: string;
  email: string;
  password?: string;
  profilePicture: string | null;
  isActive: boolean;
  lastLogin: Date | null;
  createdAt: Date;
  updatedAt: Date;
  currentWorkspace: mongoose.Types.ObjectId | null;
  comparePassword(candidatePassword: string): Promise<boolean>;
  omitPassword(): Omit<UserDoc, "password">;  
}

const userSchema = new Schema<UserDoc>({
    name: { type: String, required: false,trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: false, select: false },
    profilePicture: { type: String, default: null },
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date, default: null },
    currentWorkspace: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', default: null },
}, { timestamps: true})

userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        if (this.password)
        this.password = await hashPassword(this.password);
    }
    next();
});

userSchema.methods.omitPassword = function(): Omit<UserDoc, "password"> {
    const obj = this.toObject();
    delete obj.password;
    return obj;
}

userSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
    if (!this.password) return false;
    const isMatch = await comparePassword(candidatePassword, this.password);
    return isMatch;
}

const UserModel = mongoose.model<UserDoc>('User', userSchema);

export default UserModel;