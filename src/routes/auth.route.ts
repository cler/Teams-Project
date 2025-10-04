import { Router } from 'express';
import passport from 'passport';
import appConfig from '../config/app-config';
import { googleLoginCallback, loginController, registerController } from '../controllers/auth.controller';

const authRoute = Router();
const failedUrl = `${appConfig.FRONTEND_GOOGLE_CALLBACK_URL}?status=failed`;

authRoute.get("/google",
    passport.authenticate('google', { scope: ['profile', 'email'] })
)

authRoute.get("/google/callback",
    passport.authenticate('google', {
        failureRedirect: failedUrl,
    }),
    googleLoginCallback
)



authRoute.post("/register",registerController)

authRoute.post("/login",loginController)
export default authRoute;