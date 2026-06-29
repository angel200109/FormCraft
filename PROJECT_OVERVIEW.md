# FormCraft - 问卷表单构建器

## 项目简介

FormCraft 是一个可视化问卷/表单构建平台，目标是让运营人员**无需编码，通过拖拽即可在 5 分钟内完成问卷设计与发布**。

---

## 核心功能模块

### 1. 组件库（Component Library）

左侧面板，提供可拖拽的基础表单组件：

| 组件 | 说明 |
|------|------|
| Input | 单行文本输入 |
| Textarea | 多行文本输入 |
| Radio | 单选 |
| Checkbox | 多选 |
| Select | 下拉选择 |
| DatePicker | 日期选择 |
| Rate | 评分 |
| Upload | 文件上传 |

### 2. 设计区（Canvas）

中间画布区域，支持：

- **添加组件**：从左侧拖拽组件到画布，自动生成对应表单项
- **排序**：拖拽调整组件顺序
- **删除**：点击删除按钮移除组件
- **复制**：点击复制按钮生成副本

### 3. 属性编辑器（Property Panel）

右侧面板，选中组件后可编辑其属性：

- Label（标签名称）
- Placeholder（占位提示）
- Required（是否必填）
- Description（描述说明）
- Options（Radio/Checkbox/Select 的选项管理：增/删/改）
- Validation（校验规则）
- Default Value（默认值）

修改后中间设计区**实时更新**。

### 4. 预览（Preview）

按照 Schema 真正渲染表单，支持提交操作，模拟最终用户填写体验。

### 5. JSON 编辑器（JSON Editor）

展示当前问卷的 JSON Schema，支持：

- 导出 JSON
- 复制 JSON
- 导入 JSON

---

## Schema 设计

```typescript
// 问卷
interface Survey {
  id: string
  title: string
  description: string
  fields: Field[]
}

// 字段
interface Field {
  id: string
  type: string        // 'input' | 'textarea' | 'radio' | 'checkbox' | 'select' | 'datepicker' | 'rate' | 'upload'
  label: string
  required: boolean
  props: Record<string, any>
}
```

---

## 状态管理（SurveyStore）

使用 Zustand 管理全局状态：

```
SurveyStore
├── fields          // 所有字段列表
├── selectedId      // 当前选中字段 ID
├── mode            // 当前模式: Design | Preview | JSON
├── addField()      // 添加字段
├── removeField()   // 删除字段
├── updateField()   // 更新字段属性
├── moveField()     // 移动字段（排序）
├── duplicateField()// 复制字段
└── setSelected()   // 设置选中字段
```

---

## 技术选型

| 技术 | 用途 | 备注 |
|------|------|------|
| **React 19** | UI 框架 | 组件动态渲染 |
| **TypeScript** | 类型安全 | Schema 类型保障 |
| **Vite** | 构建工具 | 开发速度快 |
| **Zustand** | 状态管理 | 轻量、简洁，管理问卷状态与 Undo |
| **dnd-kit** | 拖拽交互 | 组件拖入画布 + 列表排序 |
| **React Hook Form** | 表单渲染（可选） | Preview 模式下渲染真实表单 |
| **Zod** | Schema 校验 | 字段校验规则（必填、长度、格式等） |
| **Tailwind CSS** | 样式方案 | 快速搭建 UI |
| **shadcn/ui** | UI 组件库 | Card、Button、Input、Dialog 等 |
| **lucide-react** | 图标 | 所有 Icon |
| **ESLint** | 代码规范 | - |
| **Prettier** | 代码格式化 | - |

---

## 目录结构

```
src/
├── components/
│   ├── ComponentLibrary/   # 左侧组件库面板
│   ├── Canvas/             # 中间设计画布
│   ├── PropertyPanel/      # 右侧属性编辑器
│   ├── Preview/            # 预览模式
│   └── JsonEditor/         # JSON 查看/编辑
├── renderer/               # 各类型字段的渲染器
│   ├── InputRenderer/
│   ├── RadioRenderer/
│   └── CheckboxRenderer/
├── schema/                 # Schema 类型定义
├── store/                  # Zustand Store
├── hooks/                  # 自定义 Hooks
├── utils/                  # 工具函数
└── pages/
    └── SurveyBuilder/      # 主页面（单页应用）
```

---

## 页面布局

```
┌──────────────┬──────────────────────────────┬───────────────┐
│              │                              │               │
│  组件库       │       问卷设计区              │  属性编辑器    │
│              │                              │               │
│  Input       │  标题                        │  Label        │
│  Textarea    │                              │  Placeholder  │
│  Radio       │  姓名 ___________            │  Required     │
│  Checkbox    │  性别 ○男 ○女               │  Validation   │
│  Select      │  兴趣 ☐A ☐B ☐C             │  Default      │
│  DatePicker  │                              │               │
└──────────────┴──────────────────────────────┴───────────────┘
                     [ Preview ]  [ JSON ]
```

---

## 后续扩展（V2）

- **条件显示**：根据字段值动态显示/隐藏其他字段（如年龄 > 18 显示身份证字段）
- **分页 / Section**：支持多页问卷、分区
- **Step Form**：步骤表单
- **AI 生成问卷**：输入描述（如"员工满意度调查"），AI 自动生成 Schema
