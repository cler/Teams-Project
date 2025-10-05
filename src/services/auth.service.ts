import session from 'cookie-session';
import mongoose from 'mongoose';
import UserModel from '../models/user.model';
import AccountModel from '../models/account.model';
import WorkspaceModel from '../models/workspace.model';
import RoleModel from '../models/role.model';
import { RoleEnum } from '../enums/role.enum';
import MemberModel from '../models/member.model';
import { ProviderEnum } from '../enums/provider.enum';
import { BadRequestException } from '../utils/appError';
import { loginSchema } from '../validation/auth.validation';
import e from 'express';
import { comparePassword } from '../utils/bcrypt';

export const loginOrCreateAccountService = async (data:{
    provider: string,
    providerId: string,
    displayName: string,
    picture?: string
    email?: string,
}) => {
    // Implement your login or account creation logic here
    const { provider, providerId, displayName, picture, email } = data;
    const session = await mongoose.startSession();
    try {
        session.startTransaction();
        console.log('Starting login or account creation process...');

        let user = await UserModel.findOne({ email }).session(session);
        if (!user) {
            // 创建用户
            user = new UserModel({
                name: displayName,
                email,
                profilePicture: picture,
            })
            await user.save({ session });
            // 创建账号    
            const accountModel = new AccountModel({
                provider,
                providerId,
                userId: user._id,
            })
            await accountModel.save({ session });
            // 创建工作空间
            const workspace = new WorkspaceModel({
                name: 'My Workspace',
                owner: user._id,
            })
            await workspace.save({ session });
            // 获取角色权限 
            const ownerRole = await RoleModel.findOne({ name: RoleEnum.OWNER, }).session(session);
            if (!ownerRole) {
                throw new Error('Owner role not found');
            }   
            // 设置成员
            const member = new MemberModel({
                userId: user._id,
                workspaceId: workspace._id,
                role: ownerRole._id,
                joinedAt: new Date(),
            });
            await member.save({ session });
            // 设置当前工作空间
            user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
            await user.save({ session });

        }

        await session.commitTransaction();
        console.log('Login or account creation process completed successfully.');
        return { user };
    }catch (error) {
        await session.abortTransaction();
        console.error('Error during login or account creation process:', error);
        throw error;
    }finally {
        session.endSession();
    }
}

export const registerUserService = async (data:{
    name:string,
    email:string,
    password:string,
}) => {
    const { name,email,password } = data;
    const session = await mongoose.startSession();
    try {
        session.startTransaction();
        console.log('Starting login or account creation process...');

        const existingUser = await UserModel.findOne({ email }).session(session);
        if (existingUser) {
            throw new BadRequestException("Email already exists");
        }
        // 创建用户
        let user = new UserModel({
            name,
            email,
            password,
        })
        await user.save({ session });
        // 创建账号    
        const accountModel = new AccountModel({
            provider:ProviderEnum.Email,
            providerId:email,
            userId: user._id,
        })
        await accountModel.save({ session });
        // 创建工作空间
        const workspace = new WorkspaceModel({
            name: 'My Workspace',
            owner: user._id,
        })
        await workspace.save({ session });
        // 获取角色权限 
        const ownerRole = await RoleModel.findOne({ name: RoleEnum.OWNER, }).session(session);
        if (!ownerRole) {
            throw new Error('Owner role not found');
        }   
        // 设置成员
        const member = new MemberModel({
            userId: user._id,
            workspaceId: workspace._id,
            role: ownerRole._id,
            joinedAt: new Date(),
        });
        await member.save({ session });
        // 设置当前工作空间
        user.currentWorkspace = workspace._id as mongoose.Types.ObjectId;
        await user.save({ session });
        await session.commitTransaction();
        console.log('Login or account creation process completed successfully.');
        return { userid:user._id,workspaceId: workspace._id};
    }catch (error) {
        await session.abortTransaction();
        console.error('Error during login or account creation process:', error);
        throw error;
    }finally {
        session.endSession();
    }
}

export const varifyUserService = async (email: string, password:string ) => {
    loginSchema.parse({email,password}) 
    const account = await AccountModel.findOne({ provider:ProviderEnum.Email,providerId:email })
    if(!account){
        throw new BadRequestException("Invalid email or password")
    }

    const user = await UserModel.findById(account.userId).select('+password')
    if(!user){
        throw new BadRequestException("Invalid user not found")
    }
    const isMatch = await comparePassword(password,user.password || '')
    if(isMatch){
        return user.omitPassword()
    }else {
        throw new BadRequestException("Invalid email or password")    
    }
}