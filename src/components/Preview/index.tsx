import { useForm } from 'react-hook-form'
import { useSurveyStore } from '@/store/surveyStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import type { Field } from '@/schema/types'

function RenderField({ field }: { field: Field; register: ReturnType<typeof useForm>['register'] }) {
  switch (field.type) {
    case 'input':
      return (
        <Input
          placeholder={field.props.placeholder}
          className="h-8 text-xs"
        />
      )
    case 'textarea':
      return (
        <Textarea
          placeholder={field.props.placeholder}
          rows={2}
          className="text-xs"
        />
      )
    case 'radio':
      return (
        <div className="flex flex-col gap-1.5">
          {(field.props.options || []).map((option) => (
            <label key={option.value} className="flex items-center gap-2 cursor-pointer">
              <input type="radio" name={field.id} value={option.value} className="accent-primary" />
              <span className="text-xs">{option.label}</span>
            </label>
          ))}
        </div>
      )
    case 'checkbox':
      return (
        <div className="flex flex-col gap-1.5">
          {(field.props.options || []).map((option) => (
            <label key={option.value} className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" value={option.value} className="accent-primary" />
              <span className="text-xs">{option.label}</span>
            </label>
          ))}
        </div>
      )
    case 'select':
      return (
        <select className="w-full rounded-md border border-input bg-background px-2 py-1.5 text-xs">
          <option value="">{field.props.placeholder || '请选择'}</option>
          {(field.props.options || []).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )
    case 'datepicker':
      return (
        <Input type="date" className="h-8 text-xs" />
      )
    case 'rate':
      return (
        <div className="flex gap-0.5">
          {Array.from({ length: field.props.max || 5 }).map((_, i) => (
            <span key={i} className="text-lg cursor-pointer text-muted-foreground hover:text-yellow-400">
              ★
            </span>
          ))}
        </div>
      )
    case 'upload':
      return (
        <Input type="file" accept={field.props.accept} className="h-8 text-xs" />
      )
    default:
      return null
  }
}

export function Preview() {
  const { fields, title, description } = useSurveyStore()
  const { register, handleSubmit } = useForm()

  const onSubmit = (data: Record<string, unknown>) => {
    alert(JSON.stringify(data, null, 2))
  }

  if (fields.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-4">
        <p className="text-xs text-muted-foreground text-center">暂无字段，请先添加组件</p>
      </div>
    )
  }

  return (
    <div className="h-full overflow-y-auto p-3">
      <div className="mb-4 text-center">
        <h2 className="text-sm font-bold">{title}</h2>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
        {fields.map((field) => (
          <div key={field.id} className="space-y-1">
            <Label className="text-xs">
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </Label>
            {field.props.description && (
              <p className="text-[10px] text-muted-foreground">{field.props.description}</p>
            )}
            <RenderField field={field} register={register} />
          </div>
        ))}
        <Button type="submit" size="sm" className="mt-2">
          提交
        </Button>
      </form>
    </div>
  )
}
