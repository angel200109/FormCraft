import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import { useSurveyStore } from '@/store/surveyStore'
import { FieldItem } from './FieldItem'

export function Canvas() {
  const { fields, title, description, setTitle, setDescription } = useSurveyStore()

  const { setNodeRef, isOver } = useDroppable({
    id: 'canvas-droppable',
  })

  return (
    <div className="flex-1 p-6 overflow-y-auto">
      {/* 问卷标题区域 */}
      <div className="mb-6 text-center">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-2xl font-bold bg-transparent border-none outline-none text-center w-full text-foreground"
          placeholder="问卷标题"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="text-sm text-muted-foreground bg-transparent border-none outline-none text-center w-full mt-1"
          placeholder="问卷描述（可选）"
        />
      </div>

      {/* 字段列表 */}
      <div
        ref={setNodeRef}
        className={`min-h-75 rounded-lg border-2 border-dashed p-4 transition-colors
          ${isOver ? 'border-primary bg-primary/5' : 'border-border'}
          ${fields.length === 0 ? 'flex items-center justify-center' : ''}`}
      >
        {fields.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            从左侧拖拽组件到这里
          </p>
        ) : (
          <SortableContext
            items={fields.map((f) => f.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="flex flex-col gap-2">
              {fields.map((field) => (
                <FieldItem key={field.id} field={field} />
              ))}
            </div>
          </SortableContext>
        )}
      </div>
    </div>
  )
}
