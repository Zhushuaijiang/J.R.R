/**
 * AI 对话框组件
 */

class AIDialog {
  constructor() {
    this.currentDialog = null;
    this.isOpen = false;
    this.conversationHistory = [];
    this.markedLoaded = false;
    this.init();
  }

  init() {
    // 注入样式
    this.injectStyles();
    // 加载 marked.js 库
    this.loadMarkedLibrary();
  }
  
  /**
   * 动态加载 marked.js 库
   */
  loadMarkedLibrary() {
    if (typeof marked !== 'undefined') {
      this.markedLoaded = true;
      this.configureMarked();
      return;
    }
    
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/marked@11.1.0/marked.min.js';
    script.onload = () => {
      this.markedLoaded = true;
      this.configureMarked();
      console.log('Marked.js loaded successfully');
    };
    script.onerror = () => {
      console.error('Failed to load marked.js');
    };
    document.head.appendChild(script);
  }
  
  /**
   * 配置 marked.js
   */
  configureMarked() {
    if (typeof marked !== 'undefined' && marked.setOptions) {
      marked.setOptions({
        breaks: true,
        gfm: true,
        headerIds: false,
        mangle: false
      });
    }
  }

  injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .ai-dialog-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(5px);
        z-index: 9998;
        display: none;
        animation: fadeIn 0.3s ease;
      }

      .ai-dialog-overlay.show {
        display: block;
      }

      .ai-dialog {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        width: 90%;
        max-width: 700px;
        max-height: 80vh;
        background: linear-gradient(135deg, rgba(10, 14, 39, 0.98) 0%, rgba(20, 25, 60, 0.98) 100%);
        border-radius: 20px;
        border: 2px solid rgba(255, 215, 0, 0.3);
        box-shadow: 
          0 30px 80px rgba(0, 0, 0, 0.8),
          0 0 0 1px rgba(255, 215, 0, 0.1),
          inset 0 0 60px rgba(255, 215, 0, 0.05);
        z-index: 9999;
        display: none;
        flex-direction: column;
        animation: dialogSlideIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }

      .ai-dialog.show {
        display: flex;
        transform: translate(-50%, -50%) scale(1);
      }

      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      @keyframes dialogSlideIn {
        from {
          transform: translate(-50%, -50%) scale(0.8);
          opacity: 0;
        }
        to {
          transform: translate(-50%, -50%) scale(1);
          opacity: 1;
        }
      }

      .ai-dialog-header {
        padding: 25px 30px;
        border-bottom: 1px solid rgba(255, 215, 0, 0.2);
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .ai-dialog-title {
        font-family: 'Cinzel', serif;
        font-size: 1.5em;
        color: #ffd700;
        text-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
        margin: 0;
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .ai-dialog-title::before {
        content: '✨';
        font-size: 1.2em;
      }

      .ai-dialog-close {
        background: none;
        border: none;
        color: #ffd700;
        font-size: 1.8em;
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
      }

      .ai-dialog-close:hover {
        background: rgba(255, 215, 0, 0.1);
        transform: rotate(90deg);
      }

      .ai-dialog-body {
        padding: 25px 30px;
        overflow-y: auto;
        flex: 1;
        min-height: 300px;
        max-height: 500px;
      }

      .ai-dialog-body::-webkit-scrollbar {
        width: 8px;
      }

      .ai-dialog-body::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.3);
        border-radius: 10px;
      }

      .ai-dialog-body::-webkit-scrollbar-thumb {
        background: rgba(255, 215, 0, 0.5);
        border-radius: 10px;
      }

      .ai-dialog-body::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 215, 0, 0.7);
      }

      .ai-message {
        margin-bottom: 20px;
        animation: messageSlideIn 0.4s ease;
      }

      @keyframes messageSlideIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .ai-message-label {
        font-size: 0.85em;
        color: #4cc9f0;
        margin-bottom: 8px;
        font-weight: bold;
        display: flex;
        align-items: center;
        gap: 6px;
      }

      .ai-message-label::before {
        content: '●';
        font-size: 0.6em;
      }

      .ai-message-content {
        background: rgba(40, 40, 70, 0.5);
        padding: 15px 20px;
        border-radius: 12px;
        border-left: 3px solid #4cc9f0;
        color: #e9e9e9;
        line-height: 1.8;
        font-size: 1em;
      }
      
      /* Markdown 样式 */
      .ai-message-content h1,
      .ai-message-content h2,
      .ai-message-content h3,
      .ai-message-content h4,
      .ai-message-content h5,
      .ai-message-content h6 {
        color: #ffd700;
        margin-top: 1em;
        margin-bottom: 0.5em;
        font-weight: bold;
      }
      
      .ai-message-content h1 { font-size: 1.8em; }
      .ai-message-content h2 { font-size: 1.5em; }
      .ai-message-content h3 { font-size: 1.3em; }
      .ai-message-content h4 { font-size: 1.1em; }
      
      .ai-message-content p {
        margin-bottom: 1em;
      }
      
      .ai-message-content ul,
      .ai-message-content ol {
        margin-left: 1.5em;
        margin-bottom: 1em;
      }
      
      .ai-message-content li {
        margin-bottom: 0.5em;
      }
      
      .ai-message-content code {
        background: rgba(0, 0, 0, 0.3);
        padding: 2px 6px;
        border-radius: 3px;
        font-family: 'Courier New', monospace;
        font-size: 0.9em;
        color: #4cc9f0;
      }
      
      .ai-message-content pre {
        background: rgba(0, 0, 0, 0.4);
        padding: 15px;
        border-radius: 8px;
        overflow-x: auto;
        margin-bottom: 1em;
        border-left: 3px solid #ffd700;
      }
      
      .ai-message-content pre code {
        background: none;
        padding: 0;
        color: #e9e9e9;
      }
      
      .ai-message-content blockquote {
        border-left: 4px solid #ffd700;
        padding: 10px 15px;
        margin: 1em 0;
        background: rgba(255, 215, 0, 0.1);
        font-style: italic;
      }
      
      .ai-message-content a {
        color: #4cc9f0;
        text-decoration: none;
      }
      
      .ai-message-content a:hover {
        text-decoration: underline;
      }
      
      .ai-message-content strong {
        color: #ffd700;
        font-weight: bold;
      }
      
      .ai-message-content em {
        color: #4cc9f0;
        font-style: italic;
      }
      
      .ai-message-content table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 1em;
      }
      
      .ai-message-content table th,
      .ai-message-content table td {
        border: 1px solid rgba(255, 215, 0, 0.3);
        padding: 8px 12px;
        text-align: left;
      }
      
      .ai-message-content table th {
        background: rgba(255, 215, 0, 0.2);
        color: #ffd700;
        font-weight: bold;
      }
      
      .ai-message-content hr {
        border: none;
        border-top: 2px solid rgba(255, 215, 0, 0.3);
        margin: 1.5em 0;
      }
      
      .ai-message-content img {
        max-width: 100%;
        height: auto;
        border-radius: 8px;
        margin: 1em 0;
      }

      .ai-message.user .ai-message-label {
        color: #ffd700;
      }

      .ai-message.user .ai-message-content {
        border-left-color: #ffd700;
      }

      .ai-loading {
        display: flex;
        align-items: center;
        gap: 10px;
        color: #4cc9f0;
        padding: 15px 20px;
        background: rgba(76, 201, 240, 0.1);
        border-radius: 12px;
        border-left: 3px solid #4cc9f0;
      }

      .ai-loading-dots {
        display: flex;
        gap: 5px;
      }

      .ai-loading-dot {
        width: 8px;
        height: 8px;
        background: #4cc9f0;
        border-radius: 50%;
        animation: dotPulse 1.4s ease-in-out infinite;
      }

      .ai-loading-dot:nth-child(2) {
        animation-delay: 0.2s;
      }

      .ai-loading-dot:nth-child(3) {
        animation-delay: 0.4s;
      }

      @keyframes dotPulse {
        0%, 80%, 100% {
          opacity: 0.3;
          transform: scale(0.8);
        }
        40% {
          opacity: 1;
          transform: scale(1);
        }
      }

      .ai-dialog-footer {
        padding: 20px 30px;
        border-top: 1px solid rgba(255, 215, 0, 0.2);
        display: flex;
        gap: 10px;
      }

      .ai-dialog-input {
        flex: 1;
        background: rgba(40, 40, 70, 0.6);
        border: 1px solid rgba(255, 215, 0, 0.3);
        border-radius: 10px;
        padding: 12px 18px;
        color: #e9e9e9;
        font-size: 1em;
        font-family: 'Lora', serif;
        outline: none;
        transition: all 0.3s ease;
      }

      .ai-dialog-input:focus {
        border-color: rgba(255, 215, 0, 0.6);
        box-shadow: 0 0 15px rgba(255, 215, 0, 0.2);
      }

      .ai-dialog-input::placeholder {
        color: rgba(233, 233, 233, 0.5);
      }

      .ai-dialog-send {
        background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
        border: none;
        border-radius: 10px;
        padding: 12px 25px;
        color: #0a0e27;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
        font-family: 'Cinzel', serif;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .ai-dialog-send:hover {
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.6);
        transform: translateY(-2px);
      }

      .ai-dialog-send:active {
        transform: translateY(0);
      }

      .ai-dialog-send:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .ai-error {
        background: rgba(255, 107, 107, 0.1);
        border-left: 3px solid #ff6b6b;
        color: #ffb3b3;
        padding: 15px 20px;
        border-radius: 12px;
        margin-bottom: 15px;
      }

      /* AI 按钮样式 */
      .ai-trigger-btn {
        position: absolute;
        top: 10px;
        right: 10px;
        background: linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(76, 201, 240, 0.2) 100%);
        border: 2px solid rgba(255, 215, 0, 0.4);
        border-radius: 8px;
        padding: 8px 15px;
        color: #ffd700;
        font-size: 0.9em;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 6px;
        font-family: 'Cinzel', serif;
        text-transform: uppercase;
        letter-spacing: 1px;
        z-index: 10;
      }

      .ai-trigger-btn::before {
        content: '🤖';
        font-size: 1.1em;
      }

      .ai-trigger-btn:hover {
        background: linear-gradient(135deg, rgba(255, 215, 0, 0.3) 0%, rgba(76, 201, 240, 0.3) 100%);
        border-color: rgba(255, 215, 0, 0.7);
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.4);
        transform: translateY(-2px);
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * 打开对话框
   */
  open(title, initialMessage = null) {
    this.close(); // 关闭已存在的对话框

    // 创建覆盖层
    const overlay = document.createElement('div');
    overlay.className = 'ai-dialog-overlay';
    overlay.onclick = () => this.close();

    // 创建对话框
    const dialog = document.createElement('div');
    dialog.className = 'ai-dialog';
    dialog.onclick = (e) => e.stopPropagation();

    dialog.innerHTML = `
      <div class="ai-dialog-header">
        <h3 class="ai-dialog-title">${title}</h3>
        <button class="ai-dialog-close" onclick="aiDialog.close()">×</button>
      </div>
      <div class="ai-dialog-body" id="aiDialogBody">
        ${initialMessage ? this.renderInitialMessage(initialMessage) : ''}
      </div>
      <div class="ai-dialog-footer">
        <input type="text" class="ai-dialog-input" id="aiDialogInput" placeholder="输入你的问题..." />
        <button class="ai-dialog-send" id="aiDialogSend">发送</button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.body.appendChild(dialog);

    this.currentDialog = { overlay, dialog };
    this.conversationHistory = [];

    // 显示动画
    setTimeout(() => {
      overlay.classList.add('show');
      dialog.classList.add('show');
    }, 10);

    // 绑定事件
    this.bindEvents();
    
    // 如果有初始消息，自动发送
    if (initialMessage && initialMessage.userQuestion) {
      setTimeout(() => this.sendMessage(initialMessage.userQuestion), 500);
    }

    this.isOpen = true;
  }

  renderInitialMessage(message) {
    // 确保 message 和 hint 存在
    const hint = (message && message.hint) || '我是精灵宝钻智能助手，有什么想了解的吗？';
    
    return `
      <div class="ai-message">
        <div class="ai-message-label">提示</div>
        <div class="ai-message-content">${hint}</div>
      </div>
    `;
  }

  /**
   * 关闭对话框
   */
  close() {
    if (this.currentDialog) {
      this.currentDialog.overlay.classList.remove('show');
      this.currentDialog.dialog.classList.remove('show');
      
      setTimeout(() => {
        this.currentDialog.overlay.remove();
        this.currentDialog.dialog.remove();
        this.currentDialog = null;
      }, 300);
    }
    this.isOpen = false;
  }

  /**
   * 绑定事件
   */
  bindEvents() {
    const input = document.getElementById('aiDialogInput');
    const sendBtn = document.getElementById('aiDialogSend');

    sendBtn.onclick = () => {
      const question = input.value.trim();
      if (question) {
        this.sendMessage(question);
        input.value = '';
      }
    };

    input.onkeypress = (e) => {
      if (e.key === 'Enter') {
        sendBtn.click();
      }
    };
  }

  /**
   * 发送消息
   */
  async sendMessage(question) {
    const body = document.getElementById('aiDialogBody');
    
    // 检查问题是否有效
    if (!question || typeof question !== 'string') {
      return;
    }
    
    // 添加用户消息
    this.addMessage('user', '你的问题', question);

    // 显示加载状态
    const loadingId = this.showLoading();

    try {
      // 检查 AI 服务是否存在
      if (!window.aiService) {
        throw new Error('AI 服务未初始化');
      }
      
      // 调用 AI 服务
      const response = await window.aiService.chat(
        window.aiService.generateCustomPrompt(question)
      );

      // 移除加载状态
      this.hideLoading(loadingId);

      if (response.success && response.content) {
        // 添加 AI 回复
        this.addMessage('ai', 'AI 助手', response.content);
      } else {
        this.showError(response.error || '请求失败，请重试');
      }
    } catch (error) {
      this.hideLoading(loadingId);
      console.error('AI 服务错误:', error);
      
      // 根据错误类型显示不同的错误信息
      if (error.message && error.message.includes('403')) {
        this.showError('API 访问被拒绝，请检查 API 密钥是否有效');
      } else if (error.message && error.message.includes('network')) {
        this.showError('网络错误，请检查网络连接后重试');
      } else {
        this.showError(error.message || '服务器错误，请稍后重试');
      }
    }

    // 滚动到底部
    if (body) {
      body.scrollTop = body.scrollHeight;
    }
  }

  /**
   * 添加消息
   */
  addMessage(type, label, content) {
    const body = document.getElementById('aiDialogBody');
    if (!body) {
      console.error('AI 对话框未找到');
      return;
    }
    
    const message = document.createElement('div');
    message.className = `ai-message ${type}`;
    message.innerHTML = `
      <div class="ai-message-label">${label}</div>
      <div class="ai-message-content">${this.formatContent(content)}</div>
    `;
    body.appendChild(message);
  }

  /**
   * 格式化内容 - 支持 Markdown
   */
  formatContent(content) {
    // 检查 content 是否存在
    if (!content || typeof content !== 'string') {
      return '';
    }
    
    // 如果 marked.js 已加载，使用 Markdown 渲染
    if (this.markedLoaded && typeof marked !== 'undefined') {
      try {
        return marked.parse(content);
      } catch (error) {
        console.error('Markdown parsing error:', error);
        // 如果解析失败，降级到简单格式化
        return this.simpleFormat(content);
      }
    }
    
    // 降级到简单格式化
    return this.simpleFormat(content);
  }
  
  /**
   * 简单格式化（当 marked.js 不可用时）
   */
  simpleFormat(content) {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }

  /**
   * 显示加载状态
   */
  showLoading() {
    const body = document.getElementById('aiDialogBody');
    const loading = document.createElement('div');
    const loadingId = 'loading-' + Date.now();
    loading.id = loadingId;
    loading.className = 'ai-loading';
    loading.innerHTML = `
      <span>思考中</span>
      <div class="ai-loading-dots">
        <div class="ai-loading-dot"></div>
        <div class="ai-loading-dot"></div>
        <div class="ai-loading-dot"></div>
      </div>
    `;
    body.appendChild(loading);
    return loadingId;
  }

  /**
   * 隐藏加载状态
   */
  hideLoading(loadingId) {
    const loading = document.getElementById(loadingId);
    if (loading) {
      loading.remove();
    }
  }

  /**
   * 显示错误
   */
  showError(message) {
    const body = document.getElementById('aiDialogBody');
    const error = document.createElement('div');
    error.className = 'ai-error';
    error.textContent = message;
    body.appendChild(error);
  }
}

// 创建全局实例
window.aiDialog = new AIDialog();
