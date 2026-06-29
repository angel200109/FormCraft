import {
  Type,
  AlignLeft,
  CircleDot,
  CheckSquare,
  ChevronDown,
  Calendar,
  Star,
  Upload,
} from 'lucide-react'
import type { FieldType } from '@/schema/types'
import { useDraggable } from '@dnd-kit/core'

interface ComponentItem {
  type: FieldType
  label: string
  icon: React.ReactNode
}

const components: ComponentItem[] = [
  { type: 'input', label: 'Input', icon: <Type size={18} /> },
  { type: 'textarea', label: 'Textarea', icon: <AlignLeft size={18} /> },
  { type: 'radio', label: 'Radio', icon: <CircleDot size={18} /> },
  { type: 'checkbox', label: 'Checkbox', icon: <CheckSquare size={18} /> },
  { type: 'select', label: 'Select', icon: <ChevronDown size={18} /> },
  { type: 'datepicker', label: 'DatePicker', icon: <Calendar size={18} /> },
  { type: 'rate', label: 'Rate', icon: <Star size={18} /> },
  { type: 'upload', label: 'Upload', icon: <Upload size={18} /> },
]

function DraggableItem({ item }: { item: ComponentItem }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `library-${item.type}`,
    data: { type: item.type, fromLibrary: true },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`flex items-center gap-2 px-3 py-2 rounded-md border border-border 
        cursor-grab hover:bg-accent hover:text-accent-foreground transition-colors
        ${isDragging ? 'opacity-50' : ''}`}
    >
      {item.icon}
      <span className="text-sm">{item.label}</span>
    </div>
  )
}

export function ComponentLibrary() {
  return (
    <div className="w-56 border-r border-border p-4 flex flex-col gap-1 overflow-y-auto">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">组件库</h3>
      <div className="flex flex-col gap-2">
        {components.map((item) => (
          <DraggableItem key={item.type} item={item} />
        ))}
      </div>
    </div>
  )
}
