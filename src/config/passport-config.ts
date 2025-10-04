import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import appConfig from "./app-config";
import { Request } from "express";
import { NotFoundException } from "../utils/appError";
import { ProviderEnum } from "../enums/provider.enum";
import { loginOrCreateAccountService } from "../services/auth.service";


passport.use(
    new GoogleStrategy(
        {
            clientID: appConfig.GOOGLE_CLIENT_ID,
            clientSecret: appConfig.GOOGLE_CLIENT_SECRET,
            callbackURL: appConfig.GOOGLE_CALLBACK_URL,
            scope: ['profile', 'email'],
            passReqToCallback: true,
        },
        async (req:Request,accessToken, refreshToken, profile, done) => {
            try {
                const {email,sub:googleId,picture} = profile._json;
                console.log('Google profile:', profile);
                console.log("GoogleId:",googleId);
                if(!googleId){
                    throw new NotFoundException('GoogleId not found in profile');
                }

                const { user } = await loginOrCreateAccountService({
                    provider: ProviderEnum.Google,
                    providerId: googleId,
                    displayName: profile.displayName,
                    picture:picture ,
                    email: email ,
                });
                console.log('User after loginOrCreateAccountService:', user);
                done(null,user);
            }catch(err) {
                done(err,false)
            }
        }
    )
)

passport.serializeUser((user:any, done) => {
    done(null, user);
});

passport.deserializeUser((user:any, done) => {
    done(null, user);
});