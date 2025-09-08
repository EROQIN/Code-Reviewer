# 🤖 Gemini Code Reviewer

<p align="center">
  <img src="https://storage.googleapis.com/gemini-studio-gallery/project-logos/code_reviewer.svg" alt="Gemini Code Reviewer Logo" width="150">
</p>

<h3 align="center">
  一款由 Google Gemini API 驱动的智能代码审查工具
</h3>

<p align="center">
  <a href="https://github.com/EROQIN"><strong>作者: Erokin</strong></a>
</p>

---

**Gemini Code Reviewer** 是一个 Web 应用，它利用强大的 Google Gemini 模型来自动化代码审查流程。你只需将代码粘贴到编辑器中，选择对应的编程语言，即可获得关于 Bug、性能瓶颈、安全漏洞、代码风格和最佳实践等方面的详细、专业的反馈。

## ✨ 功能特性

- **多语言支持**: 支持包括 JavaScript, Python, Java, C++, Rust 在内的多种主流编程语言。
- **全面分析**: 从多个维度对代码进行深入分析，包括：
    - 🐞 **Bugs 和逻辑错误**
    - ⚡️ **性能问题**
    - 🛡️ **安全漏洞**
    - 🎨 **最佳实践和可读性**
    - 💡 **简化和重构建议**
- **即时反馈**: 快速获得由 AI 生成的审查报告，加速开发迭代周期。
- **用户友好**: 简洁直观的界面设计，提供暗色模式和响应式布局，带来舒适的使用体验。
- **Markdown 格式化**: 审查报告使用 Markdown 格式，清晰易读，重点突出。

## 💻 技术栈

- **前端**: [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **UI 样式**: [Tailwind CSS](https://tailwindcss.com/)
- **核心 AI**: [Google Gemini API (@google/genai)](https://ai.google.dev/)
- **构建与模块**: 通过 `importmap` 直接使用 ES 模块，无需打包工具。

## 🚀 快速开始 (本地部署)

你可以轻松地在本地部署和运行本项目。

### 1. 克隆仓库

首先，将项目代码克隆到你的本地计算机：

```bash
git clone <your-repository-url>
cd gemini-code-reviewer
```

### 2. 配置 API 密钥

本项目需要一个 Google Gemini API 密钥才能运行。

1.  访问 [Google AI Studio](https://aistudio.google.com/app/apikey) 获取你的 API 密钥。
2.  在项目的根目录下创建一个名为 `.env` 的文件。
3.  将你的 API 密钥添加到 `.env` 文件中，格式如下：

    ```
    API_KEY=你的_GOOGLE_API_密钥
    ```

    > **重要提示**: `services/geminiService.ts` 文件会通过 `process.env.API_KEY` 来读取这个密钥。请确保你使用的本地服务器支持加载 `.env` 文件（例如，通过 `vite` 或类似的工具）。如果你的服务器不支持，你可能需要将密钥直接写入代码中（**注意：这仅适用于本地开发，切勿将密钥提交到公共仓库！**）。

### 3. 运行项目

本项目使用 `importmap`，不需要 `npm install` 或复杂的构建步骤。你只需要一个能提供静态文件的本地 Web 服务器。

一个简单的方法是使用 VS Code 的 **Live Server** 插件：

1.  在 VS Code 中打开项目文件夹。
2.  安装 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) 插件。
3.  右键单击 `index.html` 文件，选择 `Open with Live Server`。

或者，如果你安装了 Node.js，可以使用 `http-server`：

```bash
# 安装 http-server (如果尚未安装)
npm install -g http-server

# 在项目根目录运行
http-server .
```

现在，在浏览器中打开服务器提供的地址（通常是 `http://127.0.0.1:8080` 或 `http://localhost:5500`），即可开始使用。

## 🌐 在线体验与调试

你可以通过以下链接在线体验和调试 Gemini Code Reviewer：

🔗 **[点击这里访问在线应用](https://aistudio.google.com/apps/drive/1Z40AI_AZiZ-8bTeQvVEDrL906w3OUG6g)**

> 请注意：在线体验地址可能使用共享的 API 密钥，如果遇到访问限制，建议按照上述指南进行本地部署以获得最佳体验。

## 📄 开源协议

本项目采用 [MIT License](LICENSE) 开源协议。