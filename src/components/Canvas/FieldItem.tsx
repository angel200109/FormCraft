import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2, Copy } from 'lucide-react'
import type { Field } from '@/schema/types'
import { useSurveyStore } from '@/store/surveyStore'

interface FieldItemProps {
  field: Field
}

export function FieldItem({ field }: FieldItemProps) {
  const { selectedId, setSelected, removeField, duplicateField } =
    useSurveyStore()

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const isSelected = selectedId === field.id

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center gap-2 p-3 rounded-lg border transition-all cursor-pointer
        ${isSelected ? 'border-primary bg-primary/5 shadow-sm' : 'border-border hover:border-primary/50'}
        ${isDragging ? 'opacity-50 shadow-lg' : ''}`}
      onClick={() => setSelected(field.id)}
    >
      {/* 拖拽手柄 */}
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab text-muted-foreground hover:text-foreground"
      >
        <GripVertical size={16} />
      </div>

      {/* 字段信息 */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium truncate">{field.label}</span>
          {field.required && (
            <span className="text-xs text-destructive">*</span>
          )}
        </div>
        <span className="text-xs text-muted-foreground">{field.type}</span>
      </div>

      {/* 操作按钮 */}
      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          className="p-1 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
          onClick={(e) => {
            e.stopPropagation()
            duplicateField(field.id)
          }}
          title="复制"
        >
          <Copy size={14} />
        </button>
        <button
          className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
          onClick={(e) => {
            e.stopPropagation()
            removeField(field.id)
          }}
          title="删除"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  )
}
