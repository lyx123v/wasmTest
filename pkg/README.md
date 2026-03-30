# 🦀 Rust WASM vs JavaScript 性能对比项目

这是一个展示 Rust WebAssembly 与 JavaScript 性能差异的完整项目，包含原生 HTML 版本和 Vue3 + Element Plus 版本。

## ✨ 特性

- 🚀 使用 Rust 编译为 WebAssembly
- 📊 多个性能测试场景
- 🎨 两种前端实现方式
- ⚡ 实时性能对比
- 📱 响应式设计

## 🎯 项目版本

### 1. 原生 HTML 版本 (index.html)
- 纯 HTML + CSS + JavaScript
- 无需安装依赖
- 适合快速测试

### 2. Vue3 版本 (vue-demo/)
- Vue 3 + Element Plus
- 现代化 UI 组件
- 更好的用户体验

## 🧪 性能测试项目

1. **斐波那契数列（递归）** - 测试递归调用性能
2. **质数计算** - 测试数学运算和循环性能
3. **矩阵乘法** - 测试大量数值运算
4. **蒙特卡洛估算π** - 测试随机数生成和统计计算

## 📋 前置要求

### 必需工具

1. **Rust 工具链**
```bash
# 安装 Rust (如果还没有安装)
# 访问 https://rustup.rs/ 或运行:
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

2. **wasm-pack**
```bash
# 安装 wasm-pack
cargo install wasm-pack
```

### Vue 版本额外要求

3. **Node.js**
- Node.js 16+ (推荐 18+)
- 访问 https://nodejs.org/ 下载安装

## 🚀 快速开始

### 方式 1: 原生 HTML 版本（最简单）

#### Windows:
```batch
build.bat
```

#### Linux/macOS:
```bash
chmod +x build.sh
./build.sh
```

然后在浏览器中打开 `http://localhost:8080`

### 方式 2: Vue3 版本（推荐，UI 更美观）

#### Windows:
```batch
start-vue.bat
```

#### Linux/macOS:
```bash
chmod +x start-vue.sh
./start-vue.sh
```

浏览器会自动打开 `http://localhost:3000`

## 📁 项目结构

```
WASM测试/
├── src/
│   └── lib.rs                  # Rust WASM 源代码
├── pkg/                        # 编译生成的 WASM 文件（自动生成）
├── vue-demo/                   # Vue3 版本
│   ├── src/
│   │   ├── components/
│   │   │   └── ResultDisplay.vue
│   │   ├── utils/
│   │   │   └── algorithms.js
│   │   ├── App.vue
│   │   └── main.js
│   ├── package.json
│   ├── vite.config.js
│   └── README.md              # Vue 版本详细文档
├── Cargo.toml                 # Rust 项目配置
├── index.html                 # 原生 HTML 版本
├── build.bat                  # Windows 构建脚本（HTML 版）
├── build.sh                   # Linux/macOS 构建脚本（HTML 版）
├── start-vue.bat              # Windows 启动脚本（Vue 版）
├── start-vue.sh               # Linux/macOS 启动脚本（Vue 版）
├── fix-rustup.bat             # Rust 问题修复脚本
├── 修复指南.md                 # 问题排查指南
├── 快速开始.txt                # 快速入门
└── README.md                  # 项目主文档
```

## 🎯 使用说明

### 原生 HTML 版本

1. **加载页面**：构建并启动服务器后，在浏览器中打开 `http://localhost:8080`
2. **等待 WASM 加载**：页面会显示 "WASM 模块加载成功" 的提示
3. **选择测试**：调整测试参数，点击"运行测试"按钮
4. **查看结果**：对比 Rust WASM 和 JavaScript 的性能

### Vue3 版本

1. **启动应用**：运行启动脚本
2. **自动打开浏览器**：等待 WASM 模块加载
3. **进行测试**：使用 Element Plus UI 进行交互
4. **查看结果**：更美观的结果展示

## 📊 性能说明

### 预期结果
在大多数计算密集型任务中，Rust WASM 通常比 JavaScript 快：
- **斐波那契（递归）**：约 2-5 倍
- **质数计算**：约 3-10 倍
- **矩阵乘法**：约 2-5 倍
- **蒙特卡洛模拟**：约 3-8 倍

*注意：实际性能提升取决于浏览器、硬件和测试参数*

### 为什么 WASM 更快？
1. **编译优化**：Rust 代码被编译为接近机器码的 WASM
2. **类型安全**：静态类型减少运行时检查
3. **内存管理**：更高效的内存使用
4. **无 GC 暂停**：不受垃圾回收影响

## 🔧 手动构建

如果启动脚本无法使用，可以手动构建：

### 1. 构建 WASM
```bash
wasm-pack build --target web
```

### 2A. 启动原生 HTML 版本
```bash
# 使用 Python
python -m http.server 8080

# 或使用 Python 3
python3 -m http.server 8080
```

### 2B. 启动 Vue3 版本
```bash
cd vue-demo

# 安装依赖（首次）
npm install

# 启动开发服务器
npm run dev
```

## 🐛 常见问题

### Q: 构建失败，提示找不到 wasm-pack
**A:** 运行 `cargo install wasm-pack` 安装 wasm-pack

### Q: Rust 镜像源 404 错误
**A:** 运行 `fix-rustup.bat` 或参考 `修复指南.md`

### Q: Vue 版本依赖安装很慢
**A:** 使用国内镜像：
```bash
npm install --registry=https://registry.npmmirror.com
```

### Q: 浏览器显示 CORS 错误
**A:** 确保使用 HTTP 服务器而不是直接打开 HTML 文件

### Q: 修改代码后没有效果
**A:** 
- Rust 代码：重新运行 `wasm-pack build --target web`
- Vue 代码：热更新自动生效，如果不行就重启服务器

### Q: WASM 加载失败
**A:** 
1. 确保已运行 `wasm-pack build --target web`
2. 检查 `pkg/` 目录是否存在
3. 查看浏览器控制台错误信息

## 🌟 技术栈

### 后端（WASM）
- Rust 1.91+
- wasm-bindgen
- wasm-pack

### 前端（原生版）
- HTML5
- CSS3
- Vanilla JavaScript
- ES6 Modules

### 前端（Vue 版）
- Vue 3 (Composition API)
- Element Plus
- Vite
- @element-plus/icons-vue

## 📚 学习资源

- [Rust 官方文档](https://www.rust-lang.org/)
- [WebAssembly 官方网站](https://webassembly.org/)
- [wasm-bindgen 指南](https://rustwasm.github.io/wasm-bindgen/)
- [Rust WASM 教程](https://rustwasm.github.io/docs/book/)
- [Vue 3 文档](https://cn.vuejs.org/)
- [Element Plus 文档](https://element-plus.org/zh-CN/)

## 🎓 学习建议

1. **先运行原生版本**：理解基本概念
2. **查看 Rust 代码**：学习 WASM 绑定
3. **对比 JS 实现**：理解性能差异
4. **尝试 Vue 版本**：体验现代框架集成
5. **修改参数**：观察不同场景下的性能

## 🔧 自定义开发

### 添加新的测试函数

1. 在 `src/lib.rs` 中添加 Rust 函数：
```rust
#[wasm_bindgen]
pub fn your_function(param: u32) -> u32 {
    // 你的实现
}
```

2. 在对应前端添加 JavaScript 实现

3. 重新构建 WASM：
```bash
wasm-pack build --target web
```

4. 在前端添加 UI 和测试逻辑

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 🎉 致谢

- Rust 和 WebAssembly 社区
- Vue.js 和 Element Plus 团队
- 所有开源贡献者

---

**选择你喜欢的版本，享受 Rust 和 WebAssembly 带来的性能提升！** 🚀

## 📖 更多文档

- Vue 版本详细文档：[vue-demo/README.md](vue-demo/README.md)
- 问题排查指南：[修复指南.md](修复指南.md)
- 快速入门：[快速开始.txt](快速开始.txt)
