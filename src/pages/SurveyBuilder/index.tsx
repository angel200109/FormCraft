import {
  DndContext,
  DragOverlay,
  closestCenter,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'
import { useState } from 'react'
import { ComponentLibrary } from '@/components/ComponentLibrary'
import { Canvas } from '@/components/Canvas'
import { PropertyPanel } from '@/components/PropertyPanel'
import { Preview } from '@/components/Preview'
import { JsonEditor } from '@/components/JsonEditor'
import { useSurveyStore } from '@/store/surveyStore'
import { Button } from '@/components/ui/button'
import { Eye, Code } from 'lucide-react'
import type { FieldType } from '@/schema/types'

type RightTab = 'preview' | 'json'

export function SurveyBuilder() {
  const { addField, moveField } = useSurveyStore()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [rightTab, setRightTab] = useState<RightTab>('preview')

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null)
    const { active, over } = event

    if (!over) return

    // 从组件库拖入画布
    const fromLibrary = active.data.current?.fromLibrary
    if (fromLibrary) {
      const type = active.data.current?.type as FieldType
      if (over.id === 'canvas-droppable' || over.id) {
        addField(type)
      }
      return
    }

    // 画布内排序
    if (active.id !== over.id) {
      moveField(active.id as string, over.id as string)
    }
  }

  return (
    <div className="h-screen flex flex-col">
      {/* 顶部工具栏 */}
      <header className="h-14 border-b border-border flex items-center justify-between px-4">
        <h1 className="text-lg font-semibold">FormCraft</h1>
        <div className="text-sm text-muted-foreground">可视化问卷设计器</div>
      </header>

      {/* 主体区域：四栏布局 */}
      <div className="flex-1 flex overflow-hidden">
        <DndContext
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          {/* 第一栏：组件库 */}
          <ComponentLibrary />

          {/* 第二栏：设计画布 */}
          <Canvas />

          {/* 第三栏：属性面板 */}
          <PropertyPanel />

          <DragOverlay>
            {activeId ? (
              <div className="px-3 py-2 rounded-md border border-primary bg-background shadow-lg text-sm">
                拖拽中...
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {/* 第四栏：预览 / JSON（Tab 切换） */}
        <div className="w-80 border-l border-border flex flex-col bg-muted/30">
          {/* Tab 头部 */}
          <div className="flex items-center border-b border-border px-2 py-1.5 gap-1">
            <Button
              variant={rightTab === 'preview' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setRightTab('preview')}
              className="gap-1.5 flex-1"
            >
              <Eye size={14} />
              预览
            </Button>
            <Button
              variant={rightTab === 'json' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setRightTab('json')}
              className="gap-1.5 flex-1"
            >
              <Code size={14} />
              JSON
            </Button>
          </div>

          {/* Tab 内容 */}
          <div className="flex-1 overflow-hidden">
            {rightTab === 'preview' && <Preview />}
            {rightTab === 'json' && <JsonEditor />}
          </div>
        </div>
      </div>
    </div>
  )
}
