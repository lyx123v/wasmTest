# 🚀 Vue3 + Element Plus + Rust WASM 性能对比项目

这是一个基于 Vue3、Element Plus 和 Rust WebAssembly 的现代化性能测试应用。

## ✨ 技术栈

- **前端框架**: Vue 3 (Composition API)
- **UI 组件库**: Element Plus
- **构建工具**: Vite
- **WebAssembly**: Rust + wasm-pack
- **图标**: Element Plus Icons

## 🎯 功能特性

- 🎨 现代化 UI 设计
- 📊 四种性能测试场景
- ⚡ 实时性能对比
- 📱 完全响应式布局
- 🔄 动态加载 WASM 模块
- 💡 友好的用户提示

## 📦 安装依赖

### 方式 1：使用启动脚本（推荐）

#### Windows:
```bash
# 在项目根目录运行
start-vue.bat
```

#### Linux/macOS:
```bash
# 在项目根目录运行
chmod +x start-vue.sh
./start-vue.sh
```

脚本会自动完成以下操作：
1. 检查并构建 WASM 模块
2. 安装 Vue 项目依赖
3. 启动开发服务器

### 方式 2：手动安装

#### 1. 构建 WASM（在根目录）
```bash
wasm-pack build --target web
```

#### 2. 安装 Vue 依赖（在 vue-demo 目录）
```bash
cd vue-demo
npm install
```

#### 3. 启动开发服务器
```bash
npm run dev
```

## 🚀 快速开始

### 开发模式
```bash
cd vue-demo
npm run dev
```

服务器将在 `http://localhost:3000` 启动，浏览器会自动打开。

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 📁 项目结构

```
vue-demo/
├── src/
│   ├── components/
│   │   └── ResultDisplay.vue    # 结果显示组件
│   ├── utils/
│   │   └── algorithms.js        # JavaScript 算法实现
│   ├── App.vue                  # 主应用组件
│   └── main.js                  # 应用入口
├── index.html                   # HTML 模板
├── vite.config.js              # Vite 配置
├── package.json                # 项目依赖
└── README.md                   # 项目文档
```

## 🧪 性能测试

### 1. 斐波那契数列（递归）
- **描述**: 测试递归算法性能
- **推荐参数**: 35-42
- **预期加速**: 2-5x

### 2. 质数计算
- **描述**: 测试数学运算和循环性能
- **推荐参数**: 100,000
- **预期加速**: 3-10x

### 3. 矩阵乘法
- **描述**: 测试大量数值运算
- **推荐参数**: 150-250
- **预期加速**: 2-5x

### 4. 蒙特卡洛估算π
- **描述**: 测试随机数生成和统计计算
- **推荐参数**: 10,000,000
- **预期加速**: 3-8x

## 🎨 UI 特性

### Element Plus 组件使用

- **布局组件**: Container, Header, Main, Row, Col
- **表单组件**: Form, InputNumber, Button
- **数据展示**: Card, Alert, Tag
- **图标**: 使用 @element-plus/icons-vue

### 响应式设计

- 桌面端：双列布局
- 平板端：单列或双列
- 移动端：单列布局

## 🔧 配置说明

### Vite 配置 (`vite.config.js`)

```javascript
export default {
  plugins: [
    vue(),           // Vue 3 支持
    wasm(),          // WASM 加载支持
    topLevelAwait()  // 顶层 await 支持
  ],
  server: {
    port: 3000,      // 开发服务器端口
    open: true       // 自动打开浏览器
  }
}
```

### WASM 集成

项目使用 `vite-plugin-wasm` 和 `vite-plugin-top-level-await` 插件来处理 WASM 模块的导入和加载。

## 📝 使用说明

1. **启动应用**
   - 等待 WASM 模块加载完成
   - 看到绿色的成功提示

2. **选择测试**
   - 调整测试参数（使用输入框）
   - 点击"运行测试"按钮

3. **查看结果**
   - Rust WASM 执行时间
   - JavaScript 执行时间
   - 性能加速比

4. **调整参数**
   - 可以多次运行测试
   - 尝试不同的参数值

## 🐛 常见问题

### Q: WASM 加载失败
**A**: 确保已在根目录运行 `wasm-pack build --target web`

### Q: npm install 很慢
**A**: 尝试使用国内镜像：
```bash
npm install --registry=https://registry.npmmirror.com
```

### Q: 端口 3000 被占用
**A**: 修改 `vite.config.js` 中的 `server.port` 配置

### Q: 热更新不工作
**A**: 
- 清除 Vite 缓存：`rm -rf node_modules/.vite`
- 重启开发服务器

## 🌟 性能优化建议

### 生产构建优化

1. **代码分割**: Vite 自动进行代码分割
2. **Tree Shaking**: 自动移除未使用的代码
3. **资源压缩**: 生产构建自动压缩 JS/CSS
4. **WASM 优化**: 使用 `--release` 模式构建

### Element Plus 按需导入

如需进一步减小包体积，可以配置按需导入：

```javascript
// vite.config.js
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

export default {
  plugins: [
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],
}
```

## 📚 学习资源

- [Vue 3 文档](https://cn.vuejs.org/)
- [Element Plus 文档](https://element-plus.org/zh-CN/)
- [Vite 文档](https://cn.vitejs.dev/)
- [Rust WASM 教程](https://rustwasm.github.io/docs/book/)

## 🤝 开发指南

### 添加新测试

1. 在 `src/utils/algorithms.js` 添加 JS 实现
2. 在根目录 `src/lib.rs` 添加 Rust 实现
3. 在 `App.vue` 的 `tests` 中添加配置
4. 在 `runTest` 函数中添加测试逻辑
5. 重新构建 WASM

### 自定义主题

Element Plus 支持主题定制，可以修改 CSS 变量：

```css
:root {
  --el-color-primary: #667eea;
}
```

## 📄 许可证

MIT License

## 🎉 致谢

- Vue.js 团队
- Element Plus 团队
- Rust WebAssembly 工作组

---

**享受现代化的性能测试体验！** 🚀
