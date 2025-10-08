import 'dotenv/config';
import connectDB from "../config/database-config";
import mongoose from 'mongoose';
import { RolePermissions } from "../utils/role-permission";
import RoleModel from "../models/role.model";

const seedRoles = async () => {
    console.log('Seeding roles...');
    try {
        await connectDB();

        const session = await mongoose.startSession();
        session.startTransaction();
        
        console.log('clearing existing roles...');
        await RoleModel.deleteMany({}).session(session);
        console.log('existing roles cleared.');

        for (const roleName in RolePermissions) {
            const role = roleName as keyof typeof RolePermissions;
            const permissions = RolePermissions[role];
            console.log(`Creating role: ${role} with permissions: ${permissions}`);
            const isExisting = await RoleModel.findOne({ name: role }).session(session);
            if (!isExisting) {
                const newRole = new RoleModel({ name: role, permissions });
                await newRole.save({ session });
                console.log(`Role ${role} created.`);
            } else {
                console.log(`Role ${role} already exists, skipping.`);
            }
        }

        await session.commitTransaction();
        session.endSession();
        console.log('Roles seeded successfully.');
        process.exit(0);
    } catch(err){
        console.error('Error seeding roles:', err);
    }
}

seedRoles().catch(err => {
    console.error('Unhandled error during seeding:', err);
});