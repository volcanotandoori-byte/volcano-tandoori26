import { Route, Routes } from 'react-router-dom'
import PublicLayout from './components/PublicLayout'
import AdminLayout from './components/AdminLayout'
import RequireAuth from './components/RequireAuth'
import Seo from './components/Seo'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Login from './pages/admin/Login'
import Dashboard from './pages/admin/Dashboard'
import ProductsAdmin from './pages/admin/ProductsAdmin'
import TandooriSizesAdmin from './pages/admin/TandooriSizesAdmin'
import ContentAdmin from './pages/admin/ContentAdmin'
import MessagesAdmin from './pages/admin/MessagesAdmin'
import AdminsAdmin from './pages/admin/AdminsAdmin'

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        {/* Old links (/products/1) keep working; new links are /products/1/product-name */}
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/products/:id/:slug" element={<ProductDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route
        path="/admin/login"
        element={
          <>
            <Seo title="Admin Login" noindex />
            <Login />
          </>
        }
      />
      <Route
        path="/admin"
        element={
          <RequireAuth>
            <>
              <Seo title="Admin" noindex />
              <AdminLayout />
            </>
          </RequireAuth>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ProductsAdmin />} />
        <Route path="tandoori-sizes" element={<TandooriSizesAdmin />} />
        <Route path="content" element={<ContentAdmin />} />
        <Route path="messages" element={<MessagesAdmin />} />
        <Route path="admins" element={<AdminsAdmin />} />
      </Route>
    </Routes>
  )
}
