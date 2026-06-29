import type { Field, FieldType } from './types'

/** 生成唯一 ID */
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

/** 各类型字段的默认配置 */
const fieldDefaults: Record<FieldType, Omit<Field, 'id'>> = {
  input: {
    type: 'input',
    label: '单行文本',
    required: false,
    props: {
      placeholder: '请输入',
    },
  },
  textarea: {
    type: 'textarea',
    label: '多行文本',
    required: false,
    props: {
      placeholder: '请输入',
    },
  },
  radio: {
    type: 'radio',
    label: '单选',
    required: false,
    props: {
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
  },
  checkbox: {
    type: 'checkbox',
    label: '多选',
    required: false,
    props: {
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
  },
  select: {
    type: 'select',
    label: '下拉选择',
    required: false,
    props: {
      placeholder: '请选择',
      options: [
        { label: '选项1', value: 'option1' },
        { label: '选项2', value: 'option2' },
      ],
    },
  },
  datepicker: {
    type: 'datepicker',
    label: '日期选择',
    required: false,
    props: {
      placeholder: '请选择日期',
    },
  },
  rate: {
    type: 'rate',
    label: '评分',
    required: false,
    props: {
      max: 5,
    },
  },
  upload: {
    type: 'upload',
    label: '文件上传',
    required: false,
    props: {
      accept: '*',
    },
  },
}

/** 创建指定类型的默认字段 */
export function createField(type: FieldType): Field {
  return {
    id: generateId(),
    ...fieldDefaults[type],
  }
}
