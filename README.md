```
# 一个带有代码生成的水晶百合动态背景的神秘网站

这是一个简单的静态网站，带有一个由代码生成的、不断变化的水晶百合动态背景。该项目现在已经过优化，能够完美适配移动端设备。

## 特性

- **动态背景**：背景是由 `FlowerJS` 和 `CreateJS` 生成的，每次刷新都会有不同的花朵样式和动画效果。
- **响应式布局**：借鉴了 `canvas-sketch` 的思想，实现了响应式布局，能够自动适应不同尺寸的设备屏幕。
- **本地化部署**：项目的所有 JavaScript 依赖库都已本地化，无需依赖外部 CDN，可以离线运行。
- **动态短句**：暖心的短句会像萤火虫一样，在页面的随机位置，缓缓地出现，停留片刻，然后又悄然消失。

## 技术栈

- HTML
- CSS
- JavaScript
- [CreateJS](https://createjs.com/)
- [FlowerJS](https://github.com/jirotubuyaki/FlowerJS)

## 如何运行

1. 克隆或下载本仓库。
2. 在项目根目录下，运行一个本地 Web 服务器。例如，使用 Python 的 `http.server` 模块：
   ```bash
   python -m http.server
   ```
3. 在浏览器中打开 `http://localhost:8000`（或您选择的端口）。
```