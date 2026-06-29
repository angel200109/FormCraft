import { useSurveyStore } from '@/store/surveyStore'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Plus, X } from 'lucide-react'
import type { FieldOption } from '@/schema/types'

export function PropertyPanel() {
  const { fields, selectedId, updateField } = useSurveyStore()
  const selectedField = fields.find((f) => f.id === selectedId)

  if (!selectedField) {
    return (
      <div className="w-72 border-l border-border p-4 flex items-center justify-center">
        <p className="text-sm text-muted-foreground">选择一个组件以编辑属性</p>
      </div>
    )
  }

  const hasOptions = ['radio', 'checkbox', 'select'].includes(selectedField.type)

  const handleUpdateProp = (key: string, value: unknown) => {
    updateField(selectedField.id, {
      props: { ...selectedField.props, [key]: value },
    })
  }

  const handleUpdateOption = (index: number, updates: Partial<FieldOption>) => {
    const options = [...(selectedField.props.options || [])]
    options[index] = { ...options[index], ...updates }
    handleUpdateProp('options', options)
  }

  const handleAddOption = () => {
    const options = [...(selectedField.props.options || [])]
    const idx = options.length + 1
    options.push({ label: `选项${idx}`, value: `option${idx}` })
    handleUpdateProp('options', options)
  }

  const handleRemoveOption = (index: number) => {
    const options = [...(selectedField.props.options || [])]
    options.splice(index, 1)
    handleUpdateProp('options', options)
  }

  return (
    <div className="w-72 border-l border-border p-4 overflow-y-auto">
      <h3 className="text-sm font-medium text-muted-foreground mb-4">属性编辑</h3>

      <div className="flex flex-col gap-4">
        {/* Label */}
        <div className="space-y-1.5">
          <Label htmlFor="label">标签</Label>
          <Input
            id="label"
            value={selectedField.label}
            onChange={(e) =>
              updateField(selectedField.id, { label: e.target.value })
            }
          />
        </div>

        {/* Placeholder */}
        {['input', 'textarea', 'select', 'datepicker'].includes(selectedField.type) && (
          <div className="space-y-1.5">
            <Label htmlFor="placeholder">占位提示</Label>
            <Input
              id="placeholder"
              value={selectedField.props.placeholder || ''}
              onChange={(e) => handleUpdateProp('placeholder', e.target.value)}
            />
          </div>
        )}

        {/* Description */}
        <div className="space-y-1.5">
          <Label htmlFor="description">描述</Label>
          <Textarea
            id="description"
            value={selectedField.props.description || ''}
            onChange={(e) => handleUpdateProp('description', e.target.value)}
            rows={2}
          />
        </div>

        {/* Required */}
        <div className="flex items-center justify-between">
          <Label htmlFor="required">必填</Label>
          <Switch
            id="required"
            checked={selectedField.required}
            onCheckedChange={(checked) =>
              updateField(selectedField.id, { required: checked })
            }
          />
        </div>

        {/* Options */}
        {hasOptions && (
          <div className="space-y-2">
            <Label>选项</Label>
            {(selectedField.props.options || []).map((option, index) => (
              <div key={index} className="flex items-center gap-2">
                <Input
                  value={option.label}
                  onChange={(e) =>
                    handleUpdateOption(index, { label: e.target.value, value: e.target.value })
                  }
                  className="flex-1"
                  placeholder={`选项 ${index + 1}`}
                />
                <button
                  onClick={() => handleRemoveOption(index)}
                  className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={handleAddOption}
            >
              <Plus size={14} className="mr-1" />
              添加选项
            </Button>
          </div>
        )}

        {/* Rate max */}
        {selectedField.type === 'rate' && (
          <div className="space-y-1.5">
            <Label htmlFor="max">最大分值</Label>
            <Input
              id="max"
              type="number"
              min={1}
              max={10}
              value={selectedField.props.max || 5}
              onChange={(e) => handleUpdateProp('max', Number(e.target.value))}
            />
          </div>
        )}
      </div>
    </div>
  )
}
