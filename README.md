# 精灵宝钻 - 中洲世界探索

这是一个基于J.R.R.托尔金的《精灵宝钻》创建的交互式网站，包含家族谱系图、故事地图和时间线等。

## 内容说明

### 主要文件

- `精灵宝钻.html` - 主要的交互式网站页面
- `index.html` - 使用reveal.js创建的演示文稿版本
- `data.js` - 包含所有数据的JavaScript文件
- `app.js` - 主要的应用逻辑
- `styles.css` - 样式文件
- `images/` - 包含地图SVG文件的目录

### 功能特性

1. **家族树** - 展示芬威家族的主要成员及其关系
2. **大事年表** - 按时间顺序展示重要事件
3. **故事地图** - 中洲第一纪元的地图，标注重要地点
4. **种族故事线** - 精灵、人类和矮人的特点与历史
5. **核心主题** - 作品的主要主题分析

### 演示文稿版本

我们还创建了一个使用reveal.js的演示文稿版本，可以通过[index.html](index.html)访问。

## 🚀 快速开始（一键运行）

### 方法一：直接双击文件

1. **交互式网站版本**：双击 `精灵宝钻.html` 文件
2. **演示文稿版本**：双击 `index.html` 文件

### 方法二：使用本地服务器（推荐）

#### Windows用户

**使用Python（如果已安装）：**
```powershell
# Python 3.x
python -m http.server 8000

# 或 Python 2.x
python -m SimpleHTTPServer 8000
```

**使用Node.js（如果已安装）：**
```powershell
# 首先全局安装 http-server
npm install -g http-server

# 然后运行
http-server -p 8000
```

**使用PHP（如果已安装）：**
```powershell
php -S localhost:8000
```

#### 访问方式

启动服务器后，在浏览器中打开：
- 交互式网站：http://localhost:8000/精灵宝钻.html
- 演示文稿版本：http://localhost:8000/index.html

### 方法三：使用IDE内置服务器

如果使用 WebStorm、VS Code 等IDE：
- **WebStorm**：右键点击 `精灵宝钻.html` → 选择 "Open in Browser"
- **VS Code**：安装 "Live Server" 插件，右键点击文件选择 "Open with Live Server"

## 💡 使用说明

1. 直接在浏览器中打开`精灵宝钻.html`即可查看交互式网站
2. 打开`index.html`可以查看演示文稿版本
3. 无需任何构建步骤或依赖安装，即开即用

## 数据来源

所有内容均基于J.R.R.托尔金的《精灵宝钻》及相关作品。