@echo off
echo ================================
echo Vue3 + WASM 项目启动脚本
echo ================================
echo.

echo [步骤 1/3] 检查并构建 WASM...
if not exist "pkg" (
    echo WASM 模块不存在，开始构建...
    wasm-pack build --target web
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ WASM 构建失败！
        pause
        exit /b 1
    )
    echo ✅ WASM 构建成功！
) else (
    echo ✅ WASM 模块已存在
)

echo.
echo [步骤 2/3] 检查 Vue 项目依赖...
cd vue-demo

if not exist "node_modules" (
    echo 依赖不存在，开始安装...
    echo 正在安装依赖（这可能需要几分钟）...
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo ❌ 依赖安装失败！
        echo 请检查网络连接或尝试以下命令：
        echo   npm install --registry=https://registry.npmmirror.com
        cd ..
        pause
        exit /b 1
    )
    echo ✅ 依赖安装成功！
) else (
    echo ✅ 依赖已安装
)

echo.
echo [步骤 3/3] 启动开发服务器...
echo.
echo 🚀 服务器即将启动...
echo 📱 浏览器将自动打开 http://localhost:3000
echo.
echo 按 Ctrl+C 停止服务器
echo ================================
echo.

call npm run dev

cd ..
