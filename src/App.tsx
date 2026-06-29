import { SurveyBuilder } from '@/pages/SurveyBuilder'
import { Toaster } from '@/components/ui/sonner'

function App() {
  return (
    <>
      <SurveyBuilder />
      <Toaster position="top-center" richColors />
    </>
  )
}

export default App
