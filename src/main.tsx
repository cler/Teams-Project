import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { NuqsAdapter } from "nuqs/adapters/react";

import "./index.css";
import App from "./App.tsx";
import QueryProvider from "./context/query-provider.tsx";
import { Toaster } from "./components/ui/toaster.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* React Query Provider: 提供服务端状态管理和数据缓存能力 */}
    <QueryProvider>
      {/* Nuqs Adapter: 将 URL 查询参数与 React 状态同步，支持状态持久化和分享 */}
      <NuqsAdapter>
        <App />
      </NuqsAdapter>
      {/* Toast 通知组件：用于显示全局提示消息 */}
      <Toaster />
    </QueryProvider>
  </StrictMode>
);
