@echo off
echo ================================
echo 修复 Rust WASM 目标安装问题
echo ================================
echo.

echo [步骤 1] 临时使用官方源...
set RUSTUP_DIST_SERVER=
set RUSTUP_UPDATE_ROOT=

echo [步骤 2] 更新 rustup...
rustup self update

echo [步骤 3] 更新 Rust 工具链...
rustup update

echo [步骤 4] 添加 wasm32 目标...
rustup target add wasm32-unknown-unknown

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ 修复成功！现在可以运行 build.bat 了
    echo.
    pause
) else (
    echo.
    echo ❌ 仍有问题，请尝试方法2
    echo.
    pause
)

