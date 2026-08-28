# 量潮沟通云 - 实验室

## 概述

本实验室的目标是验证产品想法是否可行。当前包含量潮沟通云产品的完整设计文档，融合了产品概况（版本A）和详细应用文档（版本B）的内容。

## 目录结构

```
docs/                           # 设计文档
├── requirement.md              # 产品需求文档
├── specification.md            # 技术规格书
├── acception.md                # 验收方案
├── implementation.md           # 实现方案
└── operation.md                # 运营方案

examples/                       # 原型演示
└── consensus-traceability/     # 共识追溯图（纯 HTML + vis-network）

src/                            # 应用源码
└── studio/                     # 共识追溯图（React + Vite + vis-network）
```

## 核心文档说明

### requirement.md - 产品需求文档
- 产品愿景和核心价值
- 三大业务场景（需求反复确认、信息散落、快速记录）
- 用户交互层（对话、白板、笔记三种模式）
- 核心模块与功能需求

### specification.md - 技术规格书
- 事件风暴架构（13个领域事件、13个命令）
- 聚合根与边界设计
- 状态机定义
- 用户交互层映射
- 核心不变量清单

### acception.md - 验收方案
- 完整的验收场景
- 验收清单和结果

### implementation.md - 实现方案
- 迭代计划和任务分解
- 技术债务管理
- 具体实现细节

### operation.md - 运营方案
- 用户增长数据
- 用户角色分类
- 运营策略

## 设计原则

1. **替人记得，而非替人思考**：AI作为记录者和搬运工
2. **隐忍的AI**：不抢戏，只做事实搬运
3. **抵抗熵增**：从混乱走向有序
4. **人机边界清晰**：AI负责记录，人负责决策

## 原型演示

| 演示 | 说明 | 打开方式 |
|------|------|----------|
| [共识追溯图（HTML 版）](examples/consensus-traceability/index.html) | 纯 HTML 原型 | 浏览器直接打开 |
| [共识追溯图（React 版）](src/studio/) | React + Vite 工程版 | `cd src/studio && npm install && npm run dev` |

## 使用说明

1. 阅读 `docs/requirement.md` 了解产品愿景和核心价值
2. 查看 `docs/specification.md` 了解技术架构和系统设计
3. 打开 `examples/consensus-traceability/index.html` 体验 HTML 原型
4. 或 `cd src/studio && npm install && npm run dev` 启动 React 版