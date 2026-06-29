import { create } from 'zustand'
import type { Field, FieldType } from '@/schema/types'
import { createField, generateId } from '@/schema/defaults'

interface SurveyState {
  // 问卷信息
  title: string
  description: string

  // 字段列表
  fields: Field[]

  // 当前选中字段
  selectedId: string | null

  // Actions
  setTitle: (title: string) => void
  setDescription: (description: string) => void
  setSelected: (id: string | null) => void

  addField: (type: FieldType, index?: number) => void
  removeField: (id: string) => void
  updateField: (id: string, updates: Partial<Field>) => void
  moveField: (activeId: string, overId: string) => void
  duplicateField: (id: string) => void
}

export const useSurveyStore = create<SurveyState>((set) => ({
  title: '未命名问卷',
  description: '',
  fields: [],
  selectedId: null,

  setTitle: (title) => set({ title }),
  setDescription: (description) => set({ description }),
  setSelected: (id) => set({ selectedId: id }),

  addField: (type, index) =>
    set((state) => {
      const newField = createField(type)
      const fields = [...state.fields]
      if (index !== undefined) {
        fields.splice(index, 0, newField)
      } else {
        fields.push(newField)
      }
      return { fields, selectedId: newField.id }
    }),

  removeField: (id) =>
    set((state) => {
      const fields = state.fields.filter((f) => f.id !== id)
      const selectedId = state.selectedId === id ? null : state.selectedId
      return { fields, selectedId }
    }),

  updateField: (id, updates) =>
    set((state) => ({
      fields: state.fields.map((f) =>
        f.id === id ? { ...f, ...updates } : f
      ),
    })),

  moveField: (activeId, overId) =>
    set((state) => {
      const oldIndex = state.fields.findIndex((f) => f.id === activeId)
      const newIndex = state.fields.findIndex((f) => f.id === overId)
      if (oldIndex === -1 || newIndex === -1) return state

      const fields = [...state.fields]
      const [moved] = fields.splice(oldIndex, 1)
      fields.splice(newIndex, 0, moved)
      return { fields }
    }),

  duplicateField: (id) =>
    set((state) => {
      const index = state.fields.findIndex((f) => f.id === id)
      if (index === -1) return state

      const original = state.fields[index]
      const duplicate: Field = {
        ...original,
        id: generateId(),
        label: `${original.label}（副本）`,
        props: { ...original.props },
      }

      const fields = [...state.fields]
      fields.splice(index + 1, 0, duplicate)
      return { fields, selectedId: duplicate.id }
    }),
}))
