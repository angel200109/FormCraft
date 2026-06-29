/** 字段类型 */
export type FieldType =
  | 'input'
  | 'textarea'
  | 'radio'
  | 'checkbox'
  | 'select'
  | 'datepicker'
  | 'rate'
  | 'upload'

/** 选项（用于 radio / checkbox / select） */
export interface FieldOption {
  label: string
  value: string
}

/** 字段属性 */
export interface FieldProps {
  placeholder?: string
  description?: string
  defaultValue?: string
  options?: FieldOption[]
  maxLength?: number
  minLength?: number
  max?: number
  min?: number
  accept?: string // upload 文件类型
}

/** 表单字段 */
export interface Field {
  id: string
  type: FieldType
  label: string
  required: boolean
  props: FieldProps
}

/** 问卷 */
export interface Survey {
  id: string
  title: string
  description: string
  fields: Field[]
}

/** 视图模式 */
export type ViewMode = 'design' | 'preview' | 'json'
