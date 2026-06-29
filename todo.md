1. 产品背景

企业运营人员经常需要创建各种问卷，例如：

用户满意度调查
员工信息收集
活动报名
培训反馈
产品调研

传统开发方式需要程序员开发页面。

现在希望：

运营自己拖拽即可生成问卷。

2. 产品目标

一句话：

不写代码，5 分钟完成一份问卷。

例如：

运营

↓

拖 Input

↓

拖 Radio

↓

拖 Checkbox

↓

修改属性

↓

保存

↓

发布
3. MVP 功能

建议只做一个页面：

Survey Builder

页面布局：

┌──────────────┬──────────────────────────────┬───────────────┐
│              │                              │               │
│ 组件库        │      问卷设计区              │ 属性编辑器     │
│              │                              │               │
│ Input        │ 标题                         │ Label         │
│ Textarea     │                              │ Placeholder   │
│ Radio        │ 姓名                         │ Required      │
│ Checkbox     │ 性别                         │ Validation    │
│ Select       │ 兴趣                         │ Default Value │
│ DatePicker   │                              │               │
└──────────────┴──────────────────────────────┴───────────────┘

          Preview | JSON
二、功能拆解
模块一：组件库

左侧：

基础组件

Input

Textarea

Radio

Checkbox

Select

DatePicker

Rate

Upload

支持：

✅ 拖拽

模块二：设计区

支持：

添加组件
Input

↓

拖到画布

自动生成：

姓名
__________
排序

例如：

姓名

年龄

兴趣

拖：

兴趣

姓名

年龄
删除

点击：

🗑

删除。

复制

点击：

📄

变成：

姓名

姓名（副本）
模块三：属性编辑器

点击：

姓名

右边：

Label

Placeholder

Required

Description

例如：

Label

真实姓名

中间立即刷新。

Radio

点击：

性别

右边：

男

女

＋ 添加

新增：

保密

实时更新。

模块四：Preview

点击：

Preview

真正渲染：

姓名

____________

性别

○ 男

○ 女

提交

完全根据 Schema。

模块五：JSON

点击：

JSON

展示：

{
  "title": "员工调查",
  "fields": [
    {
      "type":"input",
      "label":"姓名"
    }
  ]
}

支持：

导出

复制

导入

三、Schema 设计

整个问卷：

interface Survey {

    id:string

    title:string

    description:string

    fields:Field[]

}

Field：

interface Field{

    id:string

    type:string

    label:string

    required:boolean

    props:{}

}

Input：

{

 id:"1",

 type:"input",

 label:"姓名",

 required:true,

 props:{

   placeholder:"请输入姓名"

 }

}

Radio：

{

 type:"radio",

 label:"性别",

 props:{

   options:[

     {

       label:"男",

       value:"male"

     }

   ]

 }

}

以后：

React：

Schema

↓

Renderer

↓

Form
四、目录结构
src

├── components

│   ├── ComponentLibrary

│   ├── Canvas

│   ├── PropertyPanel

│   ├── Preview

│   └── JsonEditor

├── renderer

│   ├── InputRenderer

│   ├── RadioRenderer

│   ├── CheckboxRenderer

├── schema

├── store

├── hooks

├── utils

└── pages

      SurveyBuilder
五、技术选型
React

React 19

原因：

组件动态渲染最方便。

TypeScript

全部使用 TS。

Schema 类型安全。

Vite

开发速度快。

Zustand ⭐⭐⭐⭐⭐

管理：

Survey

↓

Fields

↓

Selected Field

↓

Undo

全部放这里。

dnd-kit ⭐⭐⭐⭐⭐

负责：

左侧

↓

拖

↓

画布

以及：

排序

目前 React 拖拽推荐就是它。

React Hook Form（可选）

Preview：

真正渲染 Form。

不用自己写 Form。

Zod（推荐）

负责：

Schema 校验。

例如：

不能为空

↓

最多 30 字

↓

邮箱
Tailwind CSS

快速搭 UI。

shadcn/ui

组件：

Card

Button

Input

Popover

Dialog

现代风格，非常适合 Demo。

lucide-react

所有 Icon。

prettier

代码格式化。

eslint

规范。

六、状态管理

建议：

SurveyStore

│

├── fields

├── selectedId

├── mode

│      Design

│      Preview

│      JSON

├── addField()

├── removeField()

├── updateField()

├── moveField()

├── duplicateField()

└── setSelected()

非常清晰。

七、后期可以继续扩展（V2）

以后：

增加：

条件显示

例如：

年龄 >18

↓

显示身份证

再增加：

分页

Section

Step Form


甚至：

AI 生成问卷

输入：

员工满意度调查

↓

自动生成 Schema

这是一个非常自然的 AI 功能扩展点。