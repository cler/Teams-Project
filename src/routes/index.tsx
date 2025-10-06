import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./protected.route";
import AuthRoute from "./auth.route";
import {
  authenticationRoutePaths,
  baseRoutePaths,
  protectedRoutePaths,
} from "./common/routes";
import AppLayout from "@/layout/app.layout";
import BaseLayout from "@/layout/base.layout";
import NotFound from "@/page/errors/NotFound";

/**
 * 应用路由配置
 * 
 * 路由结构说明：
 * 1. baseRoutePaths: 公开路由（如邀请链接页面），不需要身份验证
 * 2. authenticationRoutePaths: 认证相关路由（登录、注册），未登录用户才能访问
 * 3. protectedRoutePaths: 受保护路由（工作区、任务等），需要登录才能访问
 */
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ==================== 公开路由 ==================== */}
        {/* 使用 BaseLayout（基础布局，无侧边栏） */}
        <Route element={<BaseLayout />}>
          {baseRoutePaths.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Route>

        {/* ==================== 认证路由 ==================== */}
        {/* AuthRoute: 仅未登录用户可访问，已登录会重定向 */}
        <Route path="/" element={<AuthRoute />}>
          <Route element={<BaseLayout />}>
            {authenticationRoutePaths.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
          </Route>
        </Route>

        {/* ==================== 受保护路由 ==================== */}
        {/* ProtectedRoute: 需要登录才能访问，未登录会重定向到登录页 */}
        <Route path="/" element={<ProtectedRoute />}>
          {/* 使用 AppLayout（应用布局，包含侧边栏和顶部导航） */}
          <Route element={<AppLayout />}>
            {protectedRoutePaths.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
          </Route>
        </Route>

        {/* ==================== 404 页面 ==================== */}
        {/* 捕获所有未定义的路由，显示 404 页面 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
