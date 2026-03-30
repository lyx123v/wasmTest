@echo off
echo ================================
echo 构建 Rust WASM 项目
echo ================================
echo.

echo [1/2] 编译 Rust 到 WASM...
wasm-pack build --target web

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ 构建失败！
    echo 请确保已安装 wasm-pack
    echo 安装命令: cargo install wasm-pack
    pause
    exit /b 1
)

echo.
echo ✅ 构建成功！
echo.
echo [2/2] 启动本地服务器...
echo.
echo 🌐 在浏览器中打开: http://localhost:8080
echo.
echo 按 Ctrl+C 停止服务器
echo.

python -m http.server 8080

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  Python HTTP服务器启动失败
    echo 请确保已安装 Python 3
    echo 或者手动使用其他方式启动服务器
    pause
)

