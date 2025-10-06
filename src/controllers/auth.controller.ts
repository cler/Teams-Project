import { asyncHandler } from "../middlewares/async-handler.middlewares";
import appConfig from "../config/app-config";
import { regSchema } from "../validation/auth.validation";
import { HTTPSTATUS } from "../config/http-config";
import { registerUserService } from "../services/auth.service";
import passport from "passport";
import { NextFunction } from "express";
import { error } from "console";

export const googleLoginCallback = asyncHandler(async (req,res)=> {
    const currentWorkspace = req.user?.currentWorkspace;

    if(!currentWorkspace) {
        return res.redirect(`${appConfig.FRONTEND_GOOGLE_CALLBACK_URL}?status=failed`);
    }

    return res.redirect(`${appConfig.FRONTEND_URL}/workspace/${currentWorkspace}`);
})


export const registerController = asyncHandler(async (req,res)=>{
    const body = regSchema.parse(req.body)
    await registerUserService(body)

    return res.status(HTTPSTATUS.CREATED).json({
        message:'User create successfully'
    })
})


export const loginController = asyncHandler(
  async (req, res, next) => {
    passport.authenticate(
      "local",
      (
        err: Error | null,
        user: Express.User | false,
        info: { message: string } | undefined
      ) => {
        if (err) {
          return next(err);
        }

        if (!user) {
          return res.status(HTTPSTATUS.UNAUTHORIZED).json({
            message: info?.message || "Invalid email or password",
          });
        }

        req.logIn(user, (err) => {
          if (err) {
            return next(err);
          }

          return res.status(HTTPSTATUS.OK).json({
            message: "Logged in successfully",
            user,
          });
        });
      }
    )(req, res, next);
  }
);


export const logOutController = asyncHandler(
  async (req, res) => {
    req.logout((err) => {
      if (err) {
        console.error("Logout error:", err);
        return res
          .status(HTTPSTATUS.INTERNAL_SERVER_ERROR)
          .json({ error: "Failed to log out" });
      }
    });

    console.log('logout success2')
    req.session = null;
    return res
      .status(HTTPSTATUS.OK)
      .json({ message: "Logged out successfully" });
  }
);