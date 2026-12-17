import { BusinessConfigProvider } from './context/BusinessConfigContext'
import { AppRoutes } from './routes/AppRoutes'

function App() {
  return (
    <BusinessConfigProvider>
      <AppRoutes />
    </BusinessConfigProvider>
  )
}

export default App
