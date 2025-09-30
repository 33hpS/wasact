import React, { Suspense, lazy } from 'react'
import { HashRouter, Route, Routes } from 'react-router'
import ErrorBoundary from './components/common/ErrorBoundary'
import LoadingFallback from './components/common/LoadingFallback'

const HomePage = lazy(() => import('./pages/Home'))
const AnalyticsPage = lazy(() => import('./pages/Analytics'))
const HistoryPage = lazy(() => import('./pages/History'))
const CheckinPage = lazy(() => import('./pages/Checkin'))
const FaceRegisterPage = lazy(() => import('./pages/FaceRegister'))
const ProductsPage = lazy(() => import('./pages/Products'))
const ProductForm = lazy(() => import('./pages/ProductForm'))

export default function App() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}> 
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/checkin" element={<CheckinPage />} />
            <Route path="/face-register" element={<FaceRegisterPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/new" element={<ProductForm />} />
            <Route path="/products/edit/:id" element={<ProductForm />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </HashRouter>
  )
}
