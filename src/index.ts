import 'dotenv/config'
import express,{NextFunction,Request,Response} from 'express'
import cors from 'cors'
import session from 'cookie-session'
import config from './config/app-config'
import connectDB from './config/database-config'
import { errorHandler } from './middlewares/error-handler.middlewares'
import { asyncHandler } from './middlewares/async-handler.middlewares'
import { BadRequestException } from './utils/appError'
import { ErrorCodeEnum } from './enums/error-code.enum'
import './config/passport-config' // 初始化passport配置
import passport from 'passport'
import authRoute from './routes/auth.route'
import userRoute from './routes/user.route'
import { isAuth } from './middlewares/isAuth.middlewares'
import workspaceRoute from './routes/workspace.route'
import projectRouter from './routes/project.route'
import taskRouter from './routes/task.route'
import memberRoutes from './routes/member.route'

const app = express()
const BASE_URL = config.BASE_PATH

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(session({
    name: 'session',
    keys: [config.SESSION_SECRET],
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    secure: config.NODE_ENV === 'production',
    httpOnly: true,
    sameSite: 'lax',
}))

app.use(passport.initialize());
app.use(passport.session());

app.use(cors({
    origin: [config.FRONTEND_URL],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}))

app.use(BASE_URL + '/auth', authRoute)
app.use(BASE_URL + '/user', isAuth, userRoute)
app.use(BASE_URL + '/workspace',isAuth, workspaceRoute) // todo isAuth
app.use(BASE_URL + "/project",isAuth,projectRouter)
app.use(BASE_URL + "/task",isAuth,taskRouter)
app.use(BASE_URL + "/member",isAuth,memberRoutes)
app.use(errorHandler)

app.get(`${BASE_URL}/health-check`, asyncHandler(async (req: Request, res: Response) => {
    throw new BadRequestException(
      "This is a bad request",
      ErrorCodeEnum.AUTH_INVALID_TOKEN
    );
    res.status(200).json({status: 'OK', timestamp: new Date().toISOString()});
}));

app.listen(config.PORT, async () => {
    console.log(`Server running in ${config.NODE_ENV} mode on port ${config.PORT}`);
    console.log(`Base URL: ${BASE_URL}`);
    await connectDB();
});