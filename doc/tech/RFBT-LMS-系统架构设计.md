# RFBT 学习管理系统（LMS）系统架构设计文档

## 文档信息

**项目**: RFBT 学习管理系统
**版本**: v1.0
**创建日期**: 2025-10-10
**状态**: 正式版

---

## 目录

1. [系统架构概述](#1-系统架构概述)
2. [技术架构](#2-技术架构)
3. [应用架构](#3-应用架构)
4. [数据架构](#4-数据架构)
5. [部署架构](#5-部署架构)
6. [安全架构](#6-安全架构)
7. [集成架构](#7-集成架构)
8. [性能设计](#8-性能设计)
9. [高可用设计](#9-高可用设计)
10. [技术选型](#10-技术选型)

---

## 1. 系统架构概述

### 1.1 架构原则

#### 设计原则
- **可扩展性**: 支持 200+ 门店，具备横向扩展能力
- **高可用性**: 99.9% 可用性保证
- **安全性**: 符合 GDPR/PIPEDA 合规要求
- **性能优化**: 支持大规模并发访问
- **数据主权**: 所有数据托管于加拿大境内

#### 架构风格
- **微服务架构**: 模块化设计，便于维护和扩展
- **前后端分离**: 提供统一的 RESTful API
- **事件驱动**: 异步任务处理和消息通知
- **云原生**: 容器化部署，支持弹性伸缩

### 1.2 系统总体架构图

```
┌─────────────────────────────────────────────────────────────────────┐
│                          客户端层 (Client Layer)                      │
├─────────────────────────────────────────────────────────────────────┤
│  Web Browser  │  Lark Mini Program  │  Mobile Browser  │  Lark App  │
└────────┬────────────────┬──────────────────┬───────────────┬─────────┘
         │                │                  │               │
         └────────────────┴──────────────────┴───────────────┘
                                     │
                        ┌────────────▼────────────┐
                        │   CDN / Load Balancer   │
                        └────────────┬────────────┘
                                     │
         ┌───────────────────────────┴───────────────────────────┐
         │                                                         │
┌────────▼────────────────────────────────────────────────────────▼────┐
│                        API Gateway Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────────┐  │
│  │ 路由管理     │  │ 认证授权     │  │ 限流熔断                │  │
│  └──────────────┘  └──────────────┘  └──────────────────────────┘  │
└──────────────────────────────┬────────────────────────────────────┘
                               │
         ┌─────────────────────┴─────────────────────┐
         │                                             │
┌────────▼──────────┐                    ┌───────────▼───────────┐
│  应用服务层        │                    │  第三方集成层          │
│  (Service Layer)   │                    │  (Integration Layer)  │
├────────────────────┤                    ├───────────────────────┤
│ • 用户管理服务     │                    │ • Lark SSO           │
│ • 课程管理服务     │                    │ • Lark 消息推送      │
│ • 学习服务         │◄───────────────────│ • 视频存储服务       │
│ • 考试服务         │                    │ • 文件存储服务       │
│ • 报表分析服务     │                    └───────────────────────┘
│ • 通知服务         │
│ • 证书服务         │
└────────┬───────────┘
         │
┌────────▼───────────────────────────────────────────────────────────┐
│                        数据服务层 (Data Layer)                      │
├────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐    │
│  │ 关系数据库   │  │ 缓存服务     │  │ 对象存储              │    │
│  │ PostgreSQL   │  │ Redis        │  │ S3/MinIO              │    │
│  └──────────────┘  └──────────────┘  └──────────────────────┘    │
│                                                                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐    │
│  │ 消息队列     │  │ 搜索引擎     │  │ 时序数据库            │    │
│  │ RabbitMQ     │  │ Elasticsearch│  │ InfluxDB              │    │
│  └──────────────┘  └──────────────┘  └──────────────────────┘    │
└────────────────────────────────────────────────────────────────────┘
         │
┌────────▼───────────────────────────────────────────────────────────┐
│                    基础设施层 (Infrastructure Layer)                 │
├────────────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐    │
│  │ 容器编排     │  │ 服务网格     │  │ 日志监控              │    │
│  │ Kubernetes   │  │ Istio        │  │ ELK/Prometheus        │    │
│  └──────────────┘  └──────────────┘  └──────────────────────┘    │
│                                                                     │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │           云基础设施 (加拿大数据中心)                    │    │
│  │     AWS Canada / Azure Canada / Google Cloud Canada      │    │
│  └──────────────────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────────────────┘
```

---

## 2. 技术架构

### 2.1 技术栈选型

#### 前端技术栈
```yaml
Web 应用:
  框架: React 18.x / Vue 3.x
  状态管理: Redux Toolkit / Pinia
  UI 框架: Ant Design / Element Plus
  视频播放器: Video.js / Plyr
  图表库: ECharts / Chart.js
  构建工具: Vite / Webpack 5

Lark 小程序:
  框架: Lark Open Platform SDK
  开发语言: JavaScript/TypeScript

移动端:
  响应式设计: Tailwind CSS / Bootstrap 5
  PWA 支持: Service Worker
```

#### 后端技术栈
```yaml
应用框架:
  语言: Java 17 / Node.js 18
  框架: Spring Boot 3.x / NestJS
  API 规范: RESTful / GraphQL (可选)

微服务框架:
  服务注册与发现: Consul / Eureka
  配置管理: Spring Cloud Config / Consul
  API 网关: Spring Cloud Gateway / Kong

任务调度:
  定时任务: Quartz / xxl-job
  异步任务: RabbitMQ / Kafka
```

#### 数据存储
```yaml
关系数据库:
  主数据库: PostgreSQL 15.x
  读写分离: Pgpool-II

缓存:
  内存缓存: Redis 7.x (Cluster 模式)
  本地缓存: Caffeine

对象存储:
  方案: AWS S3 / MinIO
  用途: 视频、PDF、图片等文件存储

搜索引擎:
  方案: Elasticsearch 8.x
  用途: 课程搜索、日志分析

消息队列:
  方案: RabbitMQ 3.x / Kafka
  用途: 异步任务、消息通知
```

### 2.2 分层架构

```
┌─────────────────────────────────────────────────────────┐
│                   表现层 (Presentation)                  │
│              Web UI / Lark Mini Program                  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP/HTTPS
┌────────────────────────▼────────────────────────────────┐
│                   API 网关层 (Gateway)                   │
│        认证、鉴权、路由、限流、监控、日志聚合            │
└────────────────────────┬────────────────────────────────┘
                         │ gRPC/REST
┌────────────────────────▼────────────────────────────────┐
│                   应用服务层 (Service)                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐ │
│  │ 用户服务    │  │ 课程服务    │  │ 学习服务        │ │
│  └─────────────┘  └─────────────┘  └─────────────────┘ │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐ │
│  │ 考试服务    │  │ 报表服务    │  │ 通知服务        │ │
│  └─────────────┘  └─────────────┘  └─────────────────┘ │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                   业务逻辑层 (Domain)                    │
│          领域模型、业务规则、工作流引擎                 │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                   数据访问层 (Repository)                │
│          ORM (MyBatis/Hibernate)、数据库连接池           │
└────────────────────────┬────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────┐
│                   数据持久层 (Persistence)               │
│              PostgreSQL, Redis, S3, MQ                   │
└─────────────────────────────────────────────────────────┘
```

---

## 3. 应用架构

### 3.1 微服务划分

#### 核心服务

```yaml
用户管理服务 (User Service):
  职责:
    - 用户认证与授权 (SSO 集成)
    - 用户信息管理 (CRUD)
    - 角色与权限管理 (RBAC)
    - 用户分组管理
    - 批量用户操作
  数据库: user_db
  端口: 8081

课程管理服务 (Course Service):
  职责:
    - 课程创建与编辑
    - 课程内容管理
    - 课程版本控制
    - 课程审批流程
    - 多语言支持
  数据库: course_db
  端口: 8082
  依赖: 用户服务、文件存储服务

学习服务 (Learning Service):
  职责:
    - 学习进度追踪
    - 视频播放控制
    - 互动问答处理
    - 学习路径管理
    - 单元解锁控制
  数据库: learning_db
  端口: 8083
  依赖: 课程服务、用户服务

考试服务 (Exam Service):
  职责:
    - 考试创建与管理
    - 题库管理 (随机抽题)
    - 考试执行与监控
    - 自动判分与人工评分
    - 成绩管理
  数据库: exam_db
  端口: 8084
  依赖: 学习服务、用户服务

证书服务 (Certificate Service):
  职责:
    - 证书生成条件检查
    - 证书自动生成
    - 徽章管理
    - 证书下载与分享
  数据库: certificate_db
  端口: 8085
  依赖: 学习服务、考试服务

报表分析服务 (Analytics Service):
  职责:
    - 学习数据统计
    - 多维度报表生成
    - 数据可视化
    - 报表导出 (Excel/CSV/PDF/Lark)
    - 审计日志查询
  数据库: analytics_db (时序数据库)
  端口: 8086
  依赖: 所有业务服务

通知服务 (Notification Service):
  职责:
    - Lark 消息推送
    - 通知模板管理
    - 通知队列管理
    - 通知重试机制
    - 通知历史记录
  数据库: notification_db
  端口: 8087
  依赖: 消息队列
```

#### 支撑服务

```yaml
定时任务服务 (Scheduler Service):
  职责:
    - 定期复训任务 (每 3 个月)
    - 自动提醒任务 (每周)
    - 数据备份任务
    - 数据清理任务
  端口: 8088

文件存储服务 (Storage Service):
  职责:
    - 文件上传与下载
    - 视频转码与切片
    - 文件访问权限控制
    - CDN 加速
  端口: 8089

审计日志服务 (Audit Service):
  职责:
    - 操作日志记录
    - 日志查询与分析
    - 合规报告生成
  数据库: audit_db
  端口: 8090
```

### 3.2 服务间通信

```
同步通信:
  协议: RESTful API (HTTP/HTTPS)
  格式: JSON
  用途: 实时查询、关键业务流程

异步通信:
  协议: RabbitMQ / Kafka
  模式: 发布/订阅、点对点
  用途:
    - 通知推送
    - 证书生成
    - 报表生成
    - 数据同步

服务发现:
  工具: Consul / Eureka
  健康检查: HTTP/TCP
```

### 3.3 API 设计规范

#### RESTful API 设计

```yaml
用户管理 API:
  GET    /api/v1/users              # 获取用户列表
  GET    /api/v1/users/{id}         # 获取用户详情
  POST   /api/v1/users              # 创建用户
  PUT    /api/v1/users/{id}         # 更新用户
  DELETE /api/v1/users/{id}         # 删除用户
  POST   /api/v1/users/batch-import # 批量导入
  GET    /api/v1/users/export       # 导出用户

课程管理 API:
  GET    /api/v1/courses            # 获取课程列表
  GET    /api/v1/courses/{id}       # 获取课程详情
  POST   /api/v1/courses            # 创建课程
  PUT    /api/v1/courses/{id}       # 更新课程
  DELETE /api/v1/courses/{id}       # 删除课程
  POST   /api/v1/courses/{id}/publish  # 发布课程
  GET    /api/v1/courses/{id}/versions # 获取课程版本

学习 API:
  GET    /api/v1/learning/courses/{courseId}/progress  # 获取学习进度
  POST   /api/v1/learning/courses/{courseId}/start     # 开始学习
  PUT    /api/v1/learning/units/{unitId}/complete      # 完成单元
  POST   /api/v1/learning/questions/{questionId}/answer # 提交答案

考试 API:
  GET    /api/v1/exams              # 获取考试列表
  POST   /api/v1/exams              # 创建考试
  POST   /api/v1/exams/{id}/start   # 开始考试
  POST   /api/v1/exams/{id}/submit  # 提交答卷
  GET    /api/v1/exams/{id}/result  # 获取考试结果
```

#### API 安全

```yaml
认证:
  方式: JWT Token
  过期时间: 2 小时
  刷新机制: Refresh Token (7 天)

授权:
  方式: RBAC (基于角色的访问控制)
  角色: Admin, Instructor, Learner, Partner

接口限流:
  策略: 令牌桶算法
  限制:
    - 普通接口: 100 req/min/user
    - 敏感接口: 10 req/min/user

数据加密:
  传输加密: TLS 1.3
  敏感数据: AES-256
```

---

## 4. 数据架构

### 4.1 数据模型设计

#### 核心数据实体

```sql
-- 用户表
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    lark_user_id VARCHAR(100) UNIQUE NOT NULL,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE,
    role VARCHAR(50) NOT NULL,  -- Admin, Instructor, Learner, Partner
    store_id BIGINT,
    region_id BIGINT,
    partner_id BIGINT,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP
);

-- 课程表
CREATE TABLE courses (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    language VARCHAR(10) DEFAULT 'en',  -- en, fr
    status VARCHAR(20) DEFAULT 'draft', -- draft, pending, published, archived
    version INT DEFAULT 1,
    created_by BIGINT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    published_at TIMESTAMP
);

-- 课程版本表
CREATE TABLE course_versions (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id),
    version INT NOT NULL,
    content JSONB,  -- 课程内容 JSON
    change_notes TEXT,
    created_by BIGINT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(course_id, version)
);

-- 课程单元表
CREATE TABLE course_units (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT REFERENCES courses(id),
    parent_unit_id BIGINT,
    unit_type VARCHAR(20), -- chapter, lesson, video, document
    title VARCHAR(255) NOT NULL,
    content TEXT,
    video_url VARCHAR(500),
    file_url VARCHAR(500),
    duration_seconds INT,
    order_index INT NOT NULL,
    is_required BOOLEAN DEFAULT true,
    unlock_conditions JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 视频检查点表
CREATE TABLE video_checkpoints (
    id BIGSERIAL PRIMARY KEY,
    unit_id BIGINT REFERENCES course_units(id),
    time_seconds INT NOT NULL,
    question_id BIGINT,
    is_active BOOLEAN DEFAULT true
);

-- 问题表
CREATE TABLE questions (
    id BIGSERIAL PRIMARY KEY,
    question_text TEXT NOT NULL,
    question_type VARCHAR(20), -- single_choice, multiple_choice, true_false, matching
    options JSONB,
    correct_answer JSONB,
    explanation TEXT,
    created_by BIGINT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 学习进度表
CREATE TABLE learning_progress (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    course_id BIGINT REFERENCES courses(id),
    unit_id BIGINT REFERENCES course_units(id),
    status VARCHAR(20), -- not_started, in_progress, completed
    progress_percentage DECIMAL(5,2),
    time_spent_seconds INT DEFAULT 0,
    last_position_seconds INT,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, course_id, unit_id)
);

-- 考试表
CREATE TABLE exams (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    course_id BIGINT REFERENCES courses(id),
    duration_minutes INT NOT NULL,
    passing_score DECIMAL(5,2) NOT NULL,
    max_attempts INT DEFAULT 3,
    random_questions BOOLEAN DEFAULT true,
    question_count INT,
    status VARCHAR(20) DEFAULT 'draft',
    created_by BIGINT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 考试问题关联表
CREATE TABLE exam_questions (
    id BIGSERIAL PRIMARY KEY,
    exam_id BIGINT REFERENCES exams(id),
    question_id BIGINT REFERENCES questions(id),
    points DECIMAL(5,2) DEFAULT 1.0,
    order_index INT
);

-- 考试记录表
CREATE TABLE exam_attempts (
    id BIGSERIAL PRIMARY KEY,
    exam_id BIGINT REFERENCES exams(id),
    user_id BIGINT REFERENCES users(id),
    attempt_number INT NOT NULL,
    status VARCHAR(20), -- in_progress, submitted, graded
    score DECIMAL(5,2),
    is_passed BOOLEAN,
    answers JSONB,
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    submitted_at TIMESTAMP,
    graded_at TIMESTAMP
);

-- 证书表
CREATE TABLE certificates (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    course_id BIGINT REFERENCES courses(id),
    certificate_type VARCHAR(20), -- completion, achievement
    certificate_url VARCHAR(500),
    issued_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'active'
);

-- 徽章表
CREATE TABLE badges (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    badge_type VARCHAR(50),
    badge_name VARCHAR(100),
    badge_icon_url VARCHAR(500),
    earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 通知表
CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    notification_type VARCHAR(50), -- new_task, overdue, exam_result, course_update
    title VARCHAR(255),
    content TEXT,
    lark_message_id VARCHAR(100),
    status VARCHAR(20), -- pending, sent, failed, read
    sent_at TIMESTAMP,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 审计日志表
CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT REFERENCES users(id),
    action VARCHAR(100) NOT NULL,
    resource_type VARCHAR(50),
    resource_id BIGINT,
    ip_address INET,
    user_agent TEXT,
    request_data JSONB,
    response_data JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 系统配置表
CREATE TABLE system_configs (
    id BIGSERIAL PRIMARY KEY,
    config_key VARCHAR(100) UNIQUE NOT NULL,
    config_value TEXT,
    description TEXT,
    updated_by BIGINT REFERENCES users(id),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4.2 数据库设计原则

```yaml
规范化:
  - 第三范式 (3NF)
  - 适度反范式化以提升性能

索引策略:
  - 主键索引: 所有表的 id 字段
  - 唯一索引: email, lark_user_id 等
  - 普通索引:
    - user_id (高频查询)
    - course_id (高频查询)
    - created_at (时间范围查询)
  - 复合索引: (user_id, course_id), (exam_id, user_id)

分区策略:
  - audit_logs: 按月分区
  - learning_progress: 按季度分区
  - exam_attempts: 按年分区

数据保留:
  - 活跃数据: 2 年
  - 归档数据: 7 年 (合规要求)
  - 审计日志: 永久保留
```

### 4.3 数据安全

```yaml
敏感数据加密:
  字段:
    - users.email (AES-256)
    - 考试答案 (传输加密)
    - 个人身份信息

访问控制:
  - 行级安全 (RLS)
  - 列级权限控制
  - 数据脱敏 (日志中)

备份策略:
  全量备份: 每日凌晨 2:00 (加拿大时间)
  增量备份: 每 6 小时
  备份保留: 30 天
  异地备份: 加拿大不同可用区

恢复目标:
  RTO: 4 小时
  RPO: 6 小时
```

---

## 5. 部署架构

### 5.1 云基础设施

```yaml
云平台: AWS Canada (ca-central-1) / Azure Canada / GCP Canada

网络架构:
  VPC:
    - CIDR: 10.0.0.0/16
    - 可用区: 2 个 (高可用)

  子网划分:
    - Public Subnet: 10.0.1.0/24, 10.0.2.0/24
      用途: Load Balancer, NAT Gateway
    - Private Subnet: 10.0.10.0/24, 10.0.11.0/24
      用途: 应用服务
    - Database Subnet: 10.0.20.0/24, 10.0.21.0/24
      用途: 数据库服务

  安全组:
    - Web-SG: 允许 80, 443
    - App-SG: 允许来自 Web-SG 的流量
    - DB-SG: 允许来自 App-SG 的 5432 端口
```

### 5.2 Kubernetes 集群架构

```yaml
集群配置:
  版本: Kubernetes 1.28+
  节点类型:
    - Master Nodes: 3 个 (高可用)
    - Worker Nodes: 6-20 个 (自动伸缩)

命名空间:
  - production: 生产环境
  - staging: 预发布环境
  - development: 开发环境

节点规格:
  Master Node:
    CPU: 4 核
    Memory: 16 GB

  Worker Node (应用):
    CPU: 8 核
    Memory: 32 GB
    数量: 6-10 个

  Worker Node (数据):
    CPU: 16 核
    Memory: 64 GB
    存储: SSD 500GB
    数量: 2-4 个
```

### 5.3 服务部署配置

```yaml
用户管理服务:
  部署副本: 3-5
  资源配置:
    CPU: 1-2 核
    Memory: 2-4 GB
  健康检查:
    Readiness: /health/ready
    Liveness: /health/live

课程管理服务:
  部署副本: 3-5
  资源配置:
    CPU: 2-4 核
    Memory: 4-8 GB
  PVC: 100GB (课程缓存)

学习服务:
  部署副本: 5-10
  资源配置:
    CPU: 2-4 核
    Memory: 4-8 GB
  自动伸缩:
    最小副本: 5
    最大副本: 20
    CPU 阈值: 70%

考试服务:
  部署副本: 3-8
  资源配置:
    CPU: 2-4 核
    Memory: 4-8 GB
  自动伸缩:
    最小副本: 3
    最大副本: 15
    CPU 阈值: 70%

数据库:
  方案: PostgreSQL StatefulSet
  主从架构: 1 主 + 2 从
  资源配置:
    CPU: 8 核
    Memory: 32 GB
    存储: SSD 1TB
  备份: Velero + pgBackRest
```

### 5.4 部署拓扑图

```
                        Internet
                           │
                  ┌────────▼────────┐
                  │   CloudFlare    │
                  │   CDN + WAF     │
                  └────────┬────────┘
                           │
                  ┌────────▼────────┐
                  │  Load Balancer  │
                  │   (AWS ALB)     │
                  └────────┬────────┘
                           │
            ┌──────────────┴──────────────┐
            │                              │
   ┌────────▼─────────┐        ┌─────────▼────────┐
   │   AZ-A           │        │   AZ-B            │
   │                  │        │                   │
   │  ┌────────────┐  │        │  ┌─────────────┐ │
   │  │ K8s Worker │  │        │  │ K8s Worker  │ │
   │  │  Nodes     │  │        │  │  Nodes      │ │
   │  │  (3-10)    │  │        │  │  (3-10)     │ │
   │  └──────┬─────┘  │        │  └──────┬──────┘ │
   │         │        │        │         │        │
   │  ┌──────▼─────┐  │        │  ┌──────▼──────┐ │
   │  │ PostgreSQL │  │        │  │ PostgreSQL  │ │
   │  │  Primary   │◄─┼────────┼──┤  Standby    │ │
   │  └──────┬─────┘  │        │  └──────┬──────┘ │
   │         │        │        │         │        │
   │  ┌──────▼─────┐  │        │  ┌──────▼──────┐ │
   │  │   Redis    │  │        │  │   Redis     │ │
   │  │  Cluster   │◄─┼────────┼──┤  Cluster    │ │
   │  └────────────┘  │        │  └─────────────┘ │
   └──────────────────┘        └──────────────────┘
            │                              │
            └──────────────┬───────────────┘
                           │
                  ┌────────▼────────┐
                  │   S3 / MinIO    │
                  │  Object Storage │
                  └─────────────────┘
```

---

## 6. 安全架构

### 6.1 网络安全

```yaml
防火墙:
  - WAF (Web Application Firewall)
  - DDoS 防护
  - IP 白名单 (管理后台)

网络隔离:
  - 公共网络 (Public Subnet)
  - 应用网络 (Private Subnet)
  - 数据库网络 (Database Subnet)
  - 严格的安全组规则

流量加密:
  - 外部访问: TLS 1.3
  - 内部通信: mTLS (Istio)
```

### 6.2 应用安全

```yaml
身份认证:
  SSO: Lark OAuth 2.0
  MFA: 管理员强制启用
  密码策略:
    - 最小长度: 12 位
    - 复杂度要求: 大小写+数字+特殊字符
    - 过期时间: 90 天

授权控制:
  模型: RBAC (基于角色)
  角色:
    - Super Admin: 超级管理员
    - Admin: 管理员
    - Instructor: 讲师
    - Learner: 学习者
    - Partner: 合作伙伴

  权限粒度: 资源级 + 操作级

API 安全:
  - JWT Token (短期有效)
  - Refresh Token (长期有效)
  - API 签名验证
  - 请求频率限制
  - CORS 配置

输入验证:
  - 前端验证
  - 后端验证
  - SQL 注入防护 (ORM + 参数化查询)
  - XSS 防护 (输出转义)
  - CSRF 防护 (CSRF Token)
```

### 6.3 数据安全

```yaml
数据加密:
  传输中:
    - TLS 1.3 (外部)
    - mTLS (内部)

  存储中:
    - 数据库: 透明数据加密 (TDE)
    - 对象存储: 服务端加密 (SSE-S3)
    - 敏感字段: AES-256 应用层加密

数据访问:
  - 最小权限原则
  - 数据脱敏 (日志、报表)
  - 访问审计

数据备份:
  - 加密备份
  - 异地存储
  - 定期恢复演练

数据删除:
  - 逻辑删除 (软删除)
  - 符合 GDPR "被遗忘权"
  - 物理删除后的数据擦除
```

### 6.4 合规性

```yaml
GDPR 合规:
  - 用户同意机制
  - 数据访问权
  - 数据可携带权
  - 被遗忘权
  - 数据泄露通知 (72 小时)

PIPEDA 合规:
  - 数据托管于加拿大
  - 隐私政策透明
  - 用户数据保护
  - 跨境数据传输控制

审计要求:
  - 操作日志保留 2+ 年
  - 访问日志完整记录
  - 定期安全审计
  - 漏洞扫描与修复
```

---

## 7. 集成架构

### 7.1 Lark 集成

```yaml
Lark Open Platform:
  集成功能:
    - SSO 单点登录
    - 消息推送
    - 小程序嵌入
    - 通讯录同步

  认证流程:
    1. 用户点击 LMS 链接
    2. 重定向到 Lark OAuth
    3. 用户授权
    4. 获取 access_token
    5. 系统创建/更新用户
    6. 生成 JWT Token

  消息推送:
    类型:
      - 文本消息
      - 卡片消息
      - 图文消息

    场景:
      - 新任务通知
      - 逾期提醒
      - 考试结果
      - 证书生成
      - 系统公告

  API 限流:
    - 普通消息: 10 req/s
    - 群发消息: 1 req/s
    - 重试策略: 指数退避
```

### 7.2 文件存储集成

```yaml
对象存储 (S3/MinIO):
  存储桶:
    - videos: 视频文件
    - documents: PDF、PPT 等文档
    - images: 图片资源
    - certificates: 证书文件
    - backups: 备份文件

  CDN 加速:
    - CloudFront / CloudFlare
    - 全球加速节点
    - 智能缓存策略

  视频处理:
    - 转码: H.264 / H.265
    - 切片: HLS / DASH
    - 分辨率: 1080p, 720p, 480p
    - 字幕: WebVTT
    - 防盗链: Token 鉴权
```

### 7.3 第三方服务集成

```yaml
邮件服务:
  提供商: AWS SES / SendGrid
  用途:
    - 系统通知
    - 密码重置
    - 报表发送

监控告警:
  APM: Datadog / New Relic
  日志: ELK Stack
  监控: Prometheus + Grafana
  告警: PagerDuty / Opsgenie

分析服务:
  用户行为: Google Analytics
  错误追踪: Sentry
  性能监控: Lighthouse CI
```

### 7.4 集成架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        LMS 核心系统                          │
│                                                               │
│  ┌────────────┐    ┌────────────┐    ┌────────────────┐    │
│  │ 用户服务   │    │ 课程服务   │    │ 学习服务       │    │
│  └─────┬──────┘    └─────┬──────┘    └─────┬──────────┘    │
│        │                 │                  │                │
│        │                 │                  │                │
└────────┼─────────────────┼──────────────────┼────────────────┘
         │                 │                  │
         │                 │                  │
    ┌────▼────┐      ┌─────▼─────┐      ┌────▼─────┐
    │  Lark   │      │  Storage  │      │ Analytics│
    │  平台   │      │  服务     │      │  服务    │
    └────┬────┘      └─────┬─────┘      └────┬─────┘
         │                 │                  │
    ┌────▼────────────┐    │                  │
    │ • SSO 认证      │    │                  │
    │ • 消息推送      │    │                  │
    │ • 通讯录同步    │    │                  │
    │ • 小程序        │    │                  │
    └─────────────────┘    │                  │
                           │                  │
                      ┌────▼──────────┐       │
                      │ • AWS S3      │       │
                      │ • MinIO       │       │
                      │ • CloudFront  │       │
                      │ • 视频转码    │       │
                      └───────────────┘       │
                                              │
                                         ┌────▼──────────┐
                                         │ • Google      │
                                         │   Analytics   │
                                         │ • Sentry      │
                                         │ • Datadog     │
                                         └───────────────┘
```

---

## 8. 性能设计

### 8.1 性能指标

```yaml
响应时间 (95th Percentile):
  - 页面加载: < 2 秒
  - API 响应: < 500 ms
  - 视频播放启动: < 3 秒
  - 报表生成: < 5 秒

并发能力:
  - 在线用户: 2000+
  - 同时观看视频: 500+
  - 同时考试: 200+

吞吐量:
  - API TPS: 1000+
  - 消息推送: 100 msg/s
```

### 8.2 缓存策略

```yaml
多级缓存:
  L1 - 浏览器缓存:
    - 静态资源: 7 天
    - API 响应: 5 分钟

  L2 - CDN 缓存:
    - 视频文件: 30 天
    - 图片资源: 30 天
    - 文档文件: 7 天

  L3 - 应用缓存 (Caffeine):
    - 用户信息: 5 分钟
    - 课程元数据: 10 分钟

  L4 - 分布式缓存 (Redis):
    - 用户会话: 2 小时
    - 热点数据: 1 小时
    - 排行榜: 实时

缓存更新:
  策略:
    - Cache-Aside (旁路缓存)
    - Write-Through (写穿)

  失效:
    - 主动失效: 数据更新时
    - 被动失效: TTL 过期
    - 预热: 系统启动时
```

### 8.3 数据库优化

```yaml
读写分离:
  主库: 写操作 + 强一致性读
  从库: 普通读操作
  路由: 应用层自动路由

连接池:
  最小连接: 10
  最大连接: 100
  空闲超时: 10 分钟

查询优化:
  - 索引优化
  - 避免 N+1 查询
  - 分页查询
  - 只查询必要字段

慢查询监控:
  阈值: > 1 秒
  记录: 慢查询日志
  告警: 自动通知 DBA
```

### 8.4 异步处理

```yaml
消息队列:
  场景:
    - 证书生成: 异步
    - 报表生成: 异步
    - 批量通知: 异步
    - 数据导出: 异步

  消息确认:
    - 生产者确认
    - 消费者确认
    - 重试机制

后台任务:
  框架: Quartz / xxl-job
  任务:
    - 定期复训检查: 每日 02:00
    - 自动提醒: 每周一 09:00
    - 数据备份: 每日 03:00
    - 日志归档: 每周日 04:00
```

---

## 9. 高可用设计

### 9.1 可用性目标

```yaml
SLA: 99.9% (年度停机时间 < 8.76 小时)

RTO (恢复时间目标): 4 小时
RPO (恢复点目标): 6 小时
```

### 9.2 高可用架构

```yaml
应用层:
  - 无状态设计
  - 多副本部署
  - 自动伸缩
  - 健康检查
  - 滚动更新

数据层:
  - 主从复制
  - 自动故障转移
  - 数据同步复制
  - 定期备份

网络层:
  - 多可用区部署
  - 负载均衡
  - DNS 故障转移
  - 流量分发
```

### 9.3 容灾方案

```yaml
同城双活:
  - 两个可用区
  - 主备自动切换
  - 数据实时同步

异地备份:
  - 跨区域备份
  - 备份加密传输
  - 定期恢复演练

故障恢复流程:
  1. 监控系统发现故障
  2. 自动触发故障转移
  3. 切换到备用系统
  4. 通知运维团队
  5. 排查根因
  6. 修复主系统
  7. 回切流量
```

### 9.4 监控告警

```yaml
监控指标:
  基础设施:
    - CPU 使用率
    - 内存使用率
    - 磁盘 I/O
    - 网络流量

  应用:
    - 请求成功率
    - 响应时间
    - 错误率
    - 队列长度

  业务:
    - 在线用户数
    - 活跃课程数
    - 考试通过率
    - 证书生成数

告警级别:
  P0 - 紧急:
    - 服务不可用
    - 数据丢失
    - 安全事件
    响应时间: 15 分钟

  P1 - 重要:
    - 性能严重下降
    - 部分功能不可用
    响应时间: 1 小时

  P2 - 一般:
    - 性能轻微下降
    - 非关键功能异常
    响应时间: 4 小时

  P3 - 提示:
    - 优化建议
    - 容量预警
    响应时间: 1 天
```

---

## 10. 技术选型

### 10.1 技术选型对比

#### 前端框架

| 技术 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| React | 生态丰富、性能好、社区活跃 | 学习曲线陡 | ⭐⭐⭐⭐⭐ |
| Vue | 易学易用、文档完善、国内支持好 | 大型项目较少 | ⭐⭐⭐⭐ |
| Angular | 完整框架、TypeScript 原生支持 | 体积大、学习成本高 | ⭐⭐⭐ |

**推荐**: React (考虑到国际化和生态)

#### 后端框架

| 技术 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| Spring Boot | 成熟稳定、生态完善、企业级 | JVM 内存占用高 | ⭐⭐⭐⭐⭐ |
| NestJS | TypeScript、微服务友好、现代化 | 相对年轻 | ⭐⭐⭐⭐ |
| Django | 快速开发、admin 强大 | Python 性能相对低 | ⭐⭐⭐ |

**推荐**: Spring Boot (稳定性和性能)

#### 数据库

| 技术 | 优势 | 劣势 | 推荐度 |
|------|------|------|--------|
| PostgreSQL | 功能强大、JSONB 支持、开源 | 配置相对复杂 | ⭐⭐⭐⭐⭐ |
| MySQL | 简单易用、社区大 | 功能相对弱 | ⭐⭐⭐⭐ |
| MongoDB | 灵活模式、水平扩展好 | 事务支持弱 | ⭐⭐⭐ |

**推荐**: PostgreSQL (功能和性能平衡)

### 10.2 最终技术栈

```yaml
前端:
  框架: React 18
  状态管理: Redux Toolkit
  UI 组件: Ant Design
  构建工具: Vite

后端:
  语言: Java 17
  框架: Spring Boot 3.2
  微服务: Spring Cloud
  ORM: MyBatis-Plus

数据存储:
  关系数据库: PostgreSQL 15
  缓存: Redis 7 (Cluster)
  对象存储: MinIO / AWS S3
  消息队列: RabbitMQ 3.12
  搜索引擎: Elasticsearch 8

基础设施:
  容器: Docker
  编排: Kubernetes 1.28
  服务网格: Istio
  CI/CD: GitLab CI / GitHub Actions
  监控: Prometheus + Grafana
  日志: ELK Stack
  APM: Datadog

云平台:
  首选: AWS Canada
  备选: Azure Canada
```

---

## 附录

### A. 非功能需求矩阵

| 需求类型 | 指标 | 架构支撑 |
|----------|------|----------|
| 性能 | API < 500ms | 缓存、CDN、数据库优化 |
| 可用性 | 99.9% | 多副本、健康检查、自动恢复 |
| 可扩展性 | 支持 200+ 门店 | 微服务、水平扩展、K8s |
| 安全性 | GDPR/PIPEDA | 加密、审计、权限控制 |
| 合规性 | 数据主权 | 加拿大数据中心 |

### B. 技术风险评估

| 风险 | 影响 | 概率 | 缓解措施 |
|------|------|------|----------|
| Lark API 限流 | 高 | 中 | 消息队列、限流控制、重试机制 |
| 视频流量突增 | 中 | 高 | CDN 加速、限流、分级存储 |
| 数据库性能瓶颈 | 高 | 中 | 读写分离、分库分表、缓存 |
| 第三方服务故障 | 中 | 低 | 降级策略、本地缓存 |

### C. 演进路线图

**Phase 1: MVP (3 个月)**
- 核心功能实现
- 基础架构搭建
- 50 家门店试点

**Phase 2: 优化 (3 个月)**
- 性能优化
- 功能完善
- 扩展到 100 家门店

**Phase 3: 增强 (6 个月)**
- AI 推荐系统
- 高级分析
- 全部门店上线

**Phase 4: 创新 (持续)**
- 移动 App
- 游戏化学习
- 社交学习功能

---

**文档版本**: v1.0
**创建日期**: 2025-10-10
**审批状态**: 待审批
**下一步**: 进入详细设计阶段
