import { Route, Routes } from 'react-router-dom'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import StoryPointEstimatorPage from '../pages/StoryPointEstimatorPage'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/story-point-estimator" element={<StoryPointEstimatorPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
