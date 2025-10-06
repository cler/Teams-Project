import { Outlet } from "react-router-dom";

const BaseLayout = () => {
  return (
    <div className="flex flex-col w-full h-auto">
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-full mx-auto h-auto ">
          <Outlet /> {/* 路由内容渲染区域 */}
        </div>
      </div>
    </div>
  );
};

export default BaseLayout;
