import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from './SiteLayout'
import { AppointmentPage } from '../features/appointment/AppointmentPage'
import { CataloguePage } from '../features/catalogue/CataloguePage'
import { ServiceOverviewPage } from '../features/catalogue/ServiceOverviewPage'
import { ServiceCategoryPage } from '../features/catalogue/ServiceCategoryPage'
import { ContactPage } from '../pages/ContactPage'
import { GalleryPage } from '../pages/GalleryPage'
import { HomePage } from '../pages/HomePage'
import { NotFoundPage } from '../pages/NotFoundPage'

export default function App() {
  return <SiteLayout><Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/services" element={<ServiceOverviewPage />} />
    <Route path="/services/:categoryId" element={<ServiceCategoryPage />} />
    <Route path="/pricing" element={<CataloguePage />} />
    <Route path="/gallery" element={<GalleryPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="/appointment" element={<AppointmentPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes></SiteLayout>
}
