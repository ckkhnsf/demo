# RFBT 学习管理系统 (LMS) 微服务架构项目结构

## 架构概述

RFBT 学习管理系统采用微服务架构，主要面向讲师和管理员的 Web 应用，同时后端设计考虑所有角色（包括学习者和合作伙伴）。

### 核心原则

- **微服务解耦**: 按业务领域划分服务
- **独立部署**: 每个微服务可独立开发、测试和部署
- **技术栈统一**: 后端统一使用 Spring Boot + Spring Cloud
- **前端分离**: 采用 Vue3 + Element Plus 构建管理后台
- **数据隔离**: 每个微服务拥有自己的数据库
- **API 网关**: 统一入口，处理认证、路由和限流

## 项目结构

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
├── admin-web/                         # 管理后台前端
│   ├── public/                        # 静态资源
│   ├── src/
│   │   ├── api/                       # API 请求
│   │   ├── assets/                    # 资源文件
│   │   ├── components/                # 公共组件
│   │   ├── layout/                    # 布局组件
│   │   ├── router/                    # 路由配置
│   │   ├── store/                     # 状态管理
│   │   ├── styles/                    # 样式文件
│   │   ├── utils/                     # 工具类
│   │   ├── views/                     # 页面组件
│   │   │   ├── dashboard/             # 仪表盘
│   │   │   ├── user/                  # 用户管理
│   │   │   ├── course/                # 课程管理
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

## 微服务详细说明

### 1. 网关服务 (Gateway Service)

**职责**:
- 路由请求到相应的微服务
- 认证和授权
- 请求限流和熔断
- 请求/响应转换
- 跨域处理

**技术**:
- Spring Cloud Gateway
- Spring Security
- Redis (限流)

### 2. 认证授权服务 (Auth Service)

**职责**:
- 用户认证
- 令牌管理
- 权限控制
- 角色管理

**技术**:
- Spring Security
- OAuth2 / JWT
- Redis (令牌存储)

### 3. 用户管理服务 (User Service)

**职责**:
- 用户信息管理 (CRUD)
- 用户分组管理
- 角色与权限管理 (RBAC)
- 批量用户操作

**数据库表**:
- users
- roles
- user_roles
- permissions
- role_permissions
- user_groups

### 4. 课程管理服务 (Course Service)

**职责**:
- 课程创建与编辑
- 课程内容管理
- 课程版本控制
- 课程审批流程
- 多语言支持

**数据库表**:
- courses
- course_versions
- course_units
- course_materials
- course_approvals

### 5. 学习服务 (Learning Service)

**职责**:
- 学习进度追踪
- 视频播放控制
- 互动问答处理
- 学习路径管理
- 单元解锁控制

**数据库表**:
- learning_progress
- video_checkpoints
- learning_questions
- learning_answers
- learning_paths

### 6. 考试服务 (Exam Service)

**职责**:
- 考试创建与管理
- 题库管理
- 考试执行与监控
- 自动判分与人工评分
- 成绩管理

**数据库表**:
- exams
- questions
- exam_questions
- exam_attempts
- exam_results

### 7. 证书服务 (Certificate Service)

**职责**:
- 证书生成条件检查
- 证书自动生成
- 徽章管理
- 证书下载与分享

**数据库表**:
- certificates
- badges
- certificate_templates

### 8. 报表分析服务 (Analytics Service)

**职责**:
- 学习数据统计
- 多维度报表生成
- 数据可视化
- 报表导出
- 审计日志查询

**数据库表**:
- analytics_data
- reports
- audit_logs

### 9. 通知服务 (Notification Service)

**职责**:
- 消息推送
- 通知模板管理
- 通知队列管理
- 通知重试机制
- 通知历史记录

**数据库表**:
- notifications
- notification_templates
- notification_history

### 10. 文件存储服务 (Storage Service)

**职责**:
- 文件上传与下载
- 视频转码与切片
- 文件访问权限控制
- 对象存储管理

**技术**:
- MinIO / AWS S3
- FFmpeg (视频处理)

### 11. 定时任务服务 (Scheduler Service)

**职责**:
- 定期复训任务 (每 3 个月)
- 自动提醒任务 (每周)
- 数据备份任务
- 数据清理任务

**技术**:
- Spring Task / Quartz
- RabbitMQ (任务队列)

## 技术栈

### 后端技术栈

- **基础框架**: Spring Boot 2.7.x
- **微服务框架**: Spring Cloud Alibaba
- **服务注册与发现**: Nacos
- **配置中心**: Nacos Config
- **网关**: Spring Cloud Gateway
- **服务调用**: OpenFeign
- **负载均衡**: Spring Cloud LoadBalancer
- **熔断限流**: Sentinel
- **分布式事务**: Seata
- **ORM 框架**: MyBatis-Plus
- **数据库**: MySQL 8.0
- **缓存**: Redis
- **消息队列**: RabbitMQ
- **搜索引擎**: Elasticsearch (可选)
- **对象存储**: MinIO
- **日志**: ELK Stack
- **监控**: Prometheus + Grafana
- **链路追踪**: SkyWalking
- **容器化**: Docker + Kubernetes

### 前端技术栈

- **基础框架**: Vue 3
- **构建工具**: Vite
- **UI 组件库**: Element Plus
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP 客户端**: Axios
- **图表库**: ECharts
- **视频播放器**: Video.js
- **富文本编辑器**: TinyMCE / CKEditor
- **国际化**: vue-i18n
- **CSS 预处理器**: SCSS

## 数据库设计

每个微服务拥有独立的数据库，以确保服务间的松耦合。数据库命名规则为 `rfbt_lms_{service_name}`。

例如:
- `rfbt_lms_user` - 用户服务数据库
- `rfbt_lms_course` - 课程服务数据库
- `rfbt_lms_learning` - 学习服务数据库
- `rfbt_lms_exam` - 考试服务数据库
- `rfbt_lms_certificate` - 证书服务数据库
- `rfbt_lms_analytics` - 分析服务数据库
- `rfbt_lms_notification` - 通知服务数据库

## API 设计规范

- **RESTful API**: 遵循 RESTful 设计原则
- **版本控制**: API 路径包含版本号，如 `/api/v1/users`
- **统一响应格式**:
  ```json
  {
    "code": 200,
    "msg": "success",
    "data": {}
  }
  ```
- **错误处理**:
  ```json
  {
    "code": 400,
    "msg": "Bad Request",
    "data": null
  }
  ```
- **分页格式**:
  ```json
  {
    "code": 200,
    "msg": "success",
    "data": {
      "records": [],
      "total": 100,
      "size": 10,
      "current": 1,
      "pages": 10
    }
  }
  ```

## 部署架构

采用 Kubernetes 进行容器编排，每个微服务部署为独立的 Pod。

```
                   ┌─────────────────┐
                   │  Ingress/LB     │
                   └────────┬────────┘
                            │
                   ┌────────▼────────┐
                   │  Gateway Service │
                   └────────┬────────┘
                            │
       ┌───────────┬────────┴─────────┬───────────┐
       │           │                  │           │
┌──────▼─────┐┌────▼─────┐     ┌──────▼─────┐┌────▼─────┐
│Auth Service││User Svc  │ ... │Course Svc  ││Exam Svc  │
└──────┬─────┘└────┬─────┘     └──────┬─────┘└────┬─────┘
       │           │                  │           │
┌──────▼─────┐┌────▼─────┐     ┌──────▼─────┐┌────▼─────┐
│MySQL DB    ││MySQL DB  │     │MySQL DB    ││MySQL DB  │
└────────────┘└──────────┘     └────────────┘└──────────┘

┌────────────┐┌──────────┐┌────────────┐┌──────────────┐
│Redis Cluster││RabbitMQ ││MinIO/S3    ││Elasticsearch │
└────────────┘└──────────┘└────────────┘└──────────────┘

┌────────────┐┌──────────┐┌────────────┐
│Prometheus  ││Grafana   ││SkyWalking  │
└────────────┘└──────────┘└────────────┘
```

## 安全设计

- **认证**: OAuth2 + JWT
- **授权**: RBAC (基于角色的访问控制)
- **API 安全**:
  - 请求签名验证
  - 请求频率限制
  - 敏感数据加密
- **数据安全**:
  - 传输加密 (TLS)
  - 存储加密 (敏感字段)
  - 数据脱敏
- **审计日志**: 记录关键操作

## 角色设计

系统支持以下角色，每个角色拥有不同的权限:

1. **管理员**: 系统全部功能访问权限
2. **讲师**: 课程创建、编辑、审核权限
3. **学习者**: 课程学习、考试参与权限
4. **合作伙伴**: 特定课程访问权限

## 后续扩展考虑

1. **Lark 集成**: 后续可添加 Lark 集成服务，实现 SSO 和消息推送
2. **移动端支持**: 可添加移动端 API 适配层
3. **多语言支持**: 系统设计考虑国际化需求
4. **AI 推荐**: 可添加 AI 推荐服务，个性化学习路径

