# RFBT 学习管理系统 (LMS) 修改后项目结构

## 架构调整说明

根据需求，对项目结构进行以下调整：

1. **专注于 Web 前端和后端**：移除 Lark 小程序相关内容
2. **角色定位**：Web 前端专注于讲师和管理员角色
3. **后端设计**：后端 API 设计仍考虑所有角色，为后续扩展做准备
4. **初始版本**：简化部分复杂功能，专注核心业务流程

## 修改后的项目结构

```
rfbt-lms/
├── docs/                              # 项目文档
│   ├── api/                           # API 文档
│   ├── db/                            # 数据库设计文档
│   └── architecture/                  # 架构设计文档
│
├── common/                            # 公共模块
│   ├── common-core/                   # 核心工具类、常量、异常定义
│   ├── common-security/               # 安全相关公共组件
│   ├── common-redis/                  # Redis 配置和工具
│   ├── common-swagger/                # Swagger 文档配置
│   └── common-log/                    # 日志组件
│
├── gateway/                           # API 网关服务
│   ├── src/main/java/com/rfbt/gateway/
│   │   ├── config/                    # 网关配置
│   │   ├── filter/                    # 网关过滤器
│   │   ├── handler/                   # 异常处理
│   │   └── GatewayApplication.java    # 网关启动类
│   └── pom.xml                        # 网关 Maven 配置
│
├── auth-service/                      # 认证授权服务
│   ├── src/main/java/com/rfbt/auth/
│   │   ├── config/                    # 安全配置
│   │   ├── controller/                # 认证控制器
│   │   ├── service/                   # 认证服务
│   │   └── AuthApplication.java       # 认证服务启动类
│   └── pom.xml                        # 认证服务 Maven 配置
│
├── user-service/                      # 用户管理服务
│   ├── src/main/java/com/rfbt/user/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── web/                   # Web端接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── UserApplication.java       # 用户服务启动类
│   └── pom.xml                        # 用户服务 Maven 配置
│
├── course-service/                    # 课程管理服务
│   ├── src/main/java/com/rfbt/course/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── instructor/            # 讲师接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── CourseApplication.java     # 课程服务启动类
│   └── pom.xml                        # 课程服务 Maven 配置
│
├── learning-service/                  # 学习服务
│   ├── src/main/java/com/rfbt/learning/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── instructor/            # 讲师接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── LearningApplication.java   # 学习服务启动类
│   └── pom.xml                        # 学习服务 Maven 配置
│
├── exam-service/                      # 考试服务
│   ├── src/main/java/com/rfbt/exam/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── instructor/            # 讲师接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── ExamApplication.java       # 考试服务启动类
│   └── pom.xml                        # 考试服务 Maven 配置
│
├── certificate-service/               # 证书服务
│   ├── src/main/java/com/rfbt/certificate/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── instructor/            # 讲师接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── CertificateApplication.java # 证书服务启动类
│   └── pom.xml                        # 证书服务 Maven 配置
│
├── analytics-service/                 # 报表分析服务
│   ├── src/main/java/com/rfbt/analytics/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── instructor/            # 讲师接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── AnalyticsApplication.java  # 分析服务启动类
│   └── pom.xml                        # 分析服务 Maven 配置
│
├── notification-service/              # 通知服务
│   ├── src/main/java/com/rfbt/notification/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   ├── admin/                 # 管理员接口
│   │   │   └── instructor/            # 讲师接口
│   │   ├── entity/                    # 实体类
│   │   ├── mapper/                    # MyBatis-Plus Mapper
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   ├── vo/                        # 视图对象
│   │   └── NotificationApplication.java # 通知服务启动类
│   └── pom.xml                        # 通知服务 Maven 配置
│
├── storage-service/                   # 文件存储服务
│   ├── src/main/java/com/rfbt/storage/
│   │   ├── config/                    # 配置类
│   │   ├── controller/                # 控制器
│   │   │   └── web/                   # Web端接口
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   └── StorageApplication.java    # 存储服务启动类
│   └── pom.xml                        # 存储服务 Maven 配置
│
├── scheduler-service/                 # 定时任务服务
│   ├── src/main/java/com/rfbt/scheduler/
│   │   ├── config/                    # 配置类
│   │   ├── job/                       # 定时任务
│   │   ├── service/                   # 服务接口
│   │   │   └── impl/                  # 服务实现
│   │   └── SchedulerApplication.java  # 定时任务服务启动类
│   └── pom.xml                        # 定时任务服务 Maven 配置
│
├── admin-web/                         # 管理后台前端 (面向管理员和讲师)
│   ├── public/                        # 静态资源
│   ├── src/
│   │   ├── api/                       # API 请求
│   │   │   ├── user/                  # 用户相关接口
│   │   │   ├── course/                # 课程相关接口
│   │   │   ├── exam/                  # 考试相关接口
│   │   │   └── ...                    # 其他接口
│   │   ├── assets/                    # 资源文件
│   │   ├── components/                # 公共组件
│   │   │   ├── common/                # 通用组件
│   │   │   ├── course/                # 课程相关组件
│   │   │   ├── exam/                  # 考试相关组件
│   │   │   └── ...                    # 其他组件
│   │   ├── layout/                    # 布局组件
│   │   │   ├── admin/                 # 管理员布局
│   │   │   └── instructor/            # 讲师布局
│   │   ├── router/                    # 路由配置
│   │   │   ├── admin.js               # 管理员路由
│   │   │   ├── instructor.js          # 讲师路由
│   │   │   └── index.js               # 主路由
│   │   ├── store/                     # 状态管理
│   │   │   ├── modules/               # 模块化状态
│   │   │   │   ├── user.js            # 用户状态
│   │   │   │   ├── course.js          # 课程状态
│   │   │   │   └── ...                # 其他状态
│   │   │   └── index.js               # 主状态
│   │   ├── styles/                    # 样式文件
│   │   ├── utils/                     # 工具类
│   │   ├── views/                     # 页面组件
│   │   │   ├── dashboard/             # 仪表盘
│   │   │   │   ├── admin/             # 管理员仪表盘
│   │   │   │   └── instructor/        # 讲师仪表盘
│   │   │   ├── user/                  # 用户管理
│   │   │   ├── course/                # 课程管理
│   │   │   │   ├── list.vue           # 课程列表
│   │   │   │   ├── create.vue         # 创建课程
│   │   │   │   ├── edit.vue           # 编辑课程
│   │   │   │   └── detail.vue         # 课程详情
│   │   │   ├── exam/                  # 考试管理
│   │   │   ├── certificate/           # 证书管理
│   │   │   ├── analytics/             # 数据分析
│   │   │   └── system/                # 系统设置
│   │   ├── App.vue                    # 根组件
│   │   └── main.js                    # 入口文件
│   ├── .env.development               # 开发环境配置
│   ├── .env.production                # 生产环境配置
│   ├── package.json                   # 依赖配置
│   └── vite.config.js                 # Vite 配置
│
├── docker/                            # Docker 配置
│   ├── docker-compose.yml             # Docker Compose 配置
│   └── services/                      # 各服务 Dockerfile
│
├── scripts/                           # 脚本文件
│   ├── build.sh                       # 构建脚本
│   └── deploy.sh                      # 部署脚本
│
├── .gitignore                         # Git 忽略文件
├── pom.xml                            # 父 POM 文件
└── README.md                          # 项目说明
```

## 主要调整说明

### 1. 后端服务调整

1. **控制器分层**：
   - 各微服务中的控制器按角色分类，如 `admin/` 和 `instructor/`
   - 移除了针对学习者和合作伙伴的专门控制器
   - 保留了后端服务对所有角色的支持能力，为后续扩展做准备

2. **API 路径调整**：
   - Web 端 API 路径格式：`/api/v1/web/{service}/{resource}`
   - 管理员 API 路径格式：`/api/v1/admin/{resource}`
   - 讲师 API 路径格式：`/api/v1/instructor/{resource}`

3. **权限控制**：
   - 简化为基于角色的权限控制，专注于管理员和讲师角色
   - 保留了对学习者和合作伙伴角色的支持，但不开发相关接口

### 2. 前端结构调整

1. **专注于管理后台**：
   - 移除了 Lark 小程序相关内容
   - 专注于管理员和讲师的 Web 界面开发

2. **前端分层**：
   - 按角色分离路由和视图
   - 管理员和讲师使用不同的布局和权限
   - 共享公共组件和工具类

3. **功能模块**：
   - 课程管理：创建、编辑、审核课程
   - 考试管理：创建考试、题库管理、成绩查看
   - 用户管理：用户信息管理、权限分配
   - 数据分析：学习数据统计、报表生成
   - 系统设置：基础配置、权限设置

## 角色与权限设计

### 1. 管理员

**权限**:
- 系统全部功能访问权限
- 用户管理（创建、编辑、删除）
- 课程审核与发布
- 系统配置管理
- 数据分析与报表

**界面**:
- 完整的管理后台界面
- 所有功能模块访问权限

### 2. 讲师

**权限**:
- 课程创建、编辑权限
- 考试创建、管理权限
- 学习进度查看权限
- 学习者成绩查看权限

**界面**:
- 简化的管理后台界面
- 仅课程、考试、证书相关功能

## 数据库设计

保持原有的数据库设计，每个微服务拥有独立的数据库，但在表设计上增加对角色的支持：

1. **用户表 (users)**：
   - 增加 `role_type` 字段，区分管理员、讲师、学习者、合作伙伴
   - 保留对所有角色的支持

2. **权限表 (permissions)**：
   - 按角色划分权限
   - 为后续扩展做准备

## API 设计规范

1. **统一入口**：
   - 所有 API 通过网关访问
   - 网关负责认证、路由和限流

2. **路径规范**：
   - 管理员 API：`/api/v1/admin/{resource}`
   - 讲师 API：`/api/v1/instructor/{resource}`
   - 通用 API：`/api/v1/web/{resource}`

3. **响应格式**：
   ```json
   {
     "code": 200,
     "msg": "success",
     "data": {}
   }
   ```

## 安全设计

1. **认证**：
   - 基于 JWT 的认证
   - 支持用户名/密码登录
   - 为后续 SSO 集成预留扩展点

2. **授权**：
   - 基于角色的权限控制
   - 细粒度的资源访问控制

## 部署架构

采用简化的部署架构，专注于开发阶段的便捷性：

1. **开发环境**：
   - 使用 Docker Compose 部署所有服务
   - 本地开发支持热重载

2. **测试/生产环境**：
   - 使用 Kubernetes 进行容器编排
   - 简化监控和日志收集

## 后续扩展规划

1. **Lark 集成**：
   - 预留 Lark 集成服务的扩展点
   - 后续可添加 Lark SSO 和消息推送

2. **小程序支持**：
   - 后端 API 设计预留小程序接口扩展点
   - 后续可添加专门的小程序 API 控制器

3. **多端适配**：
   - 前端设计考虑响应式布局
   - 为后续移动端适配做准备

