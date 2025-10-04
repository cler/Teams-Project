import mongoose, { Document } from "mongoose";
import { ProviderEnum, ProviderEnumType } from "../enums/provider.enum";

export interface AccountDoc extends Document {
    provider: ProviderEnumType,
    providerId: string, // 存储第三方登录的用户ID、Email
    userId: mongoose.Types.ObjectId,
    refreshToken: string | null,
    tokenExpiry: Date | null,
    createdAt: Date;
}

const accountSchema = new mongoose.Schema<AccountDoc>({
    provider: { type: String, enum: Object.values(ProviderEnum), required: true },
    providerId: { type: String, required: true,unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    refreshToken: { type: String, default: null },
    tokenExpiry: { type: Date, default: null },
}, { 
    timestamps: true,
    toJSON: {
        transform(doc, ret) {
            delete ret.refreshToken;
        }
    },
 });

const AccountModel = mongoose.model<AccountDoc>('Account', accountSchema);

export default AccountModel;
