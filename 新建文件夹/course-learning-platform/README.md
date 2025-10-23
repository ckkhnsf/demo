# 选课学习平台

这是一个基于Vue2开发的选课学习平台，提供课程浏览、学习进度跟踪和资料学习等功能。

## 功能特点

- 课程展示：未学习、学习中和已完成课程的分类展示
- 课程详情：展示课程章节和学习资料
- 学习进度：跟踪每个课程和章节的学习进度
- 资料学习：支持PDF、视频和PPT等多种资料格式
- 学习导航：支持资料间切换和章节间跳转
- 响应式设计：适配不同设备屏幕

## 技术栈

- Vue 2.6
- Vue Router
- Vuex
- Element UI
- SCSS

## 项目结构

```
course-learning-platform/
├── public/                 # 静态资源
├── src/
│   ├── assets/             # 项目资源文件
│   │   ├── images/         # 图片资源
│   │   └── styles/         # 全局样式
│   ├── components/         # 公共组件
│   │   ├── course/         # 课程相关组件
│   │   └── layout/         # 布局组件
│   ├── router/             # 路由配置
│   ├── store/              # Vuex状态管理
│   ├── views/              # 页面视图
│   ├── App.vue             # 根组件
│   └── main.js             # 入口文件
├── .gitignore              # Git忽略文件
├── babel.config.js         # Babel配置
├── package.json            # 项目依赖
└── vue.config.js           # Vue配置
```

## 安装和运行

### 前提条件

- Node.js (v12.x 或更高版本)
- npm (v6.x 或更高版本)

### 安装依赖

```bash
npm install
```

### 开发模式运行

```bash
npm run serve
```

### 构建生产版本

```bash
npm run build
```

## 主要页面

1. 首页 - 展示推荐课程和课程分类
2. 我的课程 - 展示用户已选课程和学习进度
3. 课程详情 - 展示课程章节和学习资料
4. 章节学习 - 学习章节资料，跟踪学习进度

## 数据模拟

当前版本使用模拟数据进行展示。在实际项目中，您需要将模拟数据替换为真实的API调用。

## 待优化

1. 实现真实的后端API集成
2. 添加用户注册和个人中心功能
3. 增加课程评价和笔记功能
4. 支持更多类型的学习资料
5. 添加学习统计和数据分析功能

## 许可证

[MIT](https://opensource.org/licenses/MIT)
