import { useSurveyStore } from '@/store/surveyStore'
import { Button } from '@/components/ui/button'
import { Copy, Download, Upload } from 'lucide-react'
import { useRef } from 'react'
import { toast } from 'sonner'

export function JsonEditor() {
  const { title, description, fields } = useSurveyStore()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const schema = {
    title,
    description,
    fields,
  }

  const jsonString = JSON.stringify(schema, null, 2)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString)
    toast.success('已复制到剪贴板')
  }

  const handleExport = () => {
    const blob = new Blob([jsonString], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${title || 'survey'}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string)
        const store = useSurveyStore.getState()
        if (data.title) store.setTitle(data.title)
        if (data.description) store.setDescription(data.description)
        if (data.fields && Array.isArray(data.fields)) {
          useSurveyStore.setState({ fields: data.fields })
        }
        toast.success('导入成功')
      } catch {
        toast.error('JSON 格式错误')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="h-full overflow-y-auto p-3">
      {/* 操作按钮 */}
      <div className="flex gap-1.5 mb-3 flex-wrap">
        <Button variant="outline" size="sm" onClick={handleCopy} className="h-7 text-xs px-2">
          <Copy size={12} className="mr-1" />
          复制
        </Button>
        <Button variant="outline" size="sm" onClick={handleExport} className="h-7 text-xs px-2">
          <Download size={12} className="mr-1" />
          导出
        </Button>
        <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()} className="h-7 text-xs px-2">
          <Upload size={12} className="mr-1" />
          导入
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImport}
        />
      </div>

      {/* JSON 展示 */}
      <pre className="bg-muted rounded-lg p-3 text-[11px] overflow-x-auto font-mono leading-relaxed">
        {jsonString}
      </pre>
    </div>
  )
}
