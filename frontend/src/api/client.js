// frontend/src/api/client.js
import { siteContent, products, tandooriSizes } from '../data/siteData'

const loadProducts = () => {
  const saved = localStorage.getItem('products')
  if (saved === null) return products

  const storedProducts = JSON.parse(saved)
  const activeProducts = storedProducts.filter((product) => product.id !== 2 && product.id !== 3)
  const missingDefaults = products.filter(
    (defaultProduct) => !activeProducts.some((storedProduct) => storedProduct.id === defaultProduct.id),
  )
  if (missingDefaults.length === 0 && activeProducts.length === storedProducts.length) return activeProducts

  const mergedProducts = [...activeProducts, ...missingDefaults]
  saveProducts(mergedProducts)
  return mergedProducts
}

const saveProducts = (items) => localStorage.setItem('products', JSON.stringify(items))
const readStored = (key, fallback) => {
  const saved = localStorage.getItem(key)
  return saved === null ? fallback : JSON.parse(saved)
}
const saveStored = (key, value) => localStorage.setItem(key, JSON.stringify(value))
const initialAdmins = [{ id: 1, username: 'admin', fullName: 'Site Administrator', password: 'Admin@123' }]
const loadAdmins = () => readStored('admins', initialAdmins)
const safeAdmins = (admins) => admins.map((admin) => ({
  id: admin.id,
  username: admin.username,
  fullName: admin.fullName,
}))
const loadMessages = () => readStored('messages', [])

const api = {
  get: async (url, config = {}) => {
    // 1. محتوى الموقع (SiteContent)
    if (url.startsWith('/api/site-content')) {
      return { data: readStored('siteContent', siteContent) }
    }

    if (url === '/api/messages') {
      return { data: [...loadMessages()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) }
    }

    if (url === '/api/admins') {
      return { data: safeAdmins(loadAdmins()) }
    }

    if (url === '/api/tandoori-sizes') {
      const saved = localStorage.getItem('tandooriSizes')
      return { data: saved === null ? tandooriSizes : JSON.parse(saved) }
    }

    if (url === '/api/products/all') {
      return { data: [...loadProducts()].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0)) }
    }

    // 2. قائمة المنتجات (Products)
    if (url === '/api/products' || url.startsWith('/api/products?')) {
      let list = loadProducts()
        .filter((p) => p.isVisible !== false && p.showOnHome !== false)
        .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
      if (config?.params?.featured || url.includes('featured=true')) {
        list = list.filter((p) => p.isFeatured)
      }
      return { data: list }
    }

    // 3. تفاصيل منتج محدد (/api/products/1)
    const productMatch = url.match(/^\/api\/products\/(\d+)$/)
    if (productMatch) {
      const id = Number(productMatch[1])
      const item = loadProducts().find((p) => p.id === id)
      if (!item || item.isVisible === false) {
        return Promise.reject({ response: { status: 404, data: { message: 'Product not found' } } })
      }
      return { data: item }
    }

    return { data: [] }
  },

  post: async (url, payload) => {
    if (url === '/api/auth/login') {
      const admin = loadAdmins().find((item) => item.username.toLowerCase() === payload.username.toLowerCase())
      if (!admin || admin.password !== payload.password) {
        return Promise.reject({ response: { status: 401, data: { message: 'Invalid username or password' } } })
      }
      return { data: { token: `local-${admin.id}`, username: admin.username, fullName: admin.fullName } }
    }

    if (url === '/api/products') {
      const items = loadProducts()
      const item = { ...payload, id: Math.max(0, ...items.map((p) => p.id)) + 1 }
      saveProducts([...items, item])
      return { data: item }
    }

    if (url === '/api/admins') {
      const admins = loadAdmins()
      if (admins.some((admin) => admin.username.toLowerCase() === payload.username.toLowerCase())) {
        return Promise.reject({ response: { status: 400, data: { message: 'Username already exists' } } })
      }
      if (!payload.password || payload.password.length < 6) {
        return Promise.reject({ response: { status: 400, data: { message: 'Password must be at least 6 characters' } } })
      }
      const admin = { ...payload, id: Math.max(0, ...admins.map((item) => item.id)) + 1 }
      saveStored('admins', [...admins, admin])
      return { data: safeAdmins([admin])[0] }
    }

    if (url === '/api/uploads') {
      const file = payload.get('file')
      if (!file) {
        return Promise.reject(new Error('Choose an image file to upload'))
      }
      const image = await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result)
        reader.onerror = () => reject(reader.error || new Error('Image could not be read'))
        reader.readAsDataURL(file)
      })
      return { data: { url: image } }
    }

    if (url === '/api/messages') {
      const messages = loadMessages()
      const products = loadProducts()
      const product = products.find((item) => item.id === Number(payload.productId))
      const message = {
        ...payload,
        id: Math.max(0, ...messages.map((item) => item.id)) + 1,
        productId: payload.productId ? Number(payload.productId) : null,
        productName: product?.name || null,
        isRead: false,
        createdAt: new Date().toISOString().slice(0, -1),
      }
      saveStored('messages', [...messages, message])
      return { data: { message: 'Message saved in this browser' } }
    }
    return { data: {} }
  },

  put: async (url, payload) => {
    if (url === '/api/site-content') {
      saveStored('siteContent', payload)
      return { data: payload }
    }

    if (url === '/api/tandoori-sizes') {
      localStorage.setItem('tandooriSizes', JSON.stringify(payload))
      return { data: payload }
    }

    if (url === '/api/admins/me/password') {
      const current = JSON.parse(localStorage.getItem('admin') || 'null')
      const admins = loadAdmins()
      const index = admins.findIndex((admin) => admin.username === current?.username)
      if (index < 0 || admins[index].password !== payload.currentPassword) {
        return Promise.reject({ response: { status: 400, data: { message: 'Current password is incorrect' } } })
      }
      if (!payload.newPassword || payload.newPassword.length < 6) {
        return Promise.reject({ response: { status: 400, data: { message: 'New password must be at least 6 characters' } } })
      }
      admins[index] = { ...admins[index], password: payload.newPassword }
      saveStored('admins', admins)
      return { data: { message: 'Password changed' } }
    }

    const messageMatch = url.match(/^\/api\/messages\/(\d+)\/read$/)
    if (messageMatch) {
      const id = Number(messageMatch[1])
      const messages = loadMessages()
      const index = messages.findIndex((item) => item.id === id)
      if (index < 0) {
        return Promise.reject({ response: { status: 404, data: { message: 'Message not found' } } })
      }
      messages[index] = { ...messages[index], isRead: true }
      saveStored('messages', messages)
      return { data: messages[index] }
    }

    const productMatch = url.match(/^\/api\/products\/(\d+)$/)
    if (productMatch) {
      const id = Number(productMatch[1])
      const items = loadProducts()
      const index = items.findIndex((p) => p.id === id)
      if (index < 0) {
        return Promise.reject({ response: { status: 404, data: { message: 'Product not found' } } })
      }
      items[index] = { ...payload, id }
      saveProducts(items)
      return { data: items[index] }
    }

    return { data: {} }
  },
  delete: async (url) => {
    const adminMatch = url.match(/^\/api\/admins\/(\d+)$/)
    if (adminMatch) {
      const id = Number(adminMatch[1])
      const admins = loadAdmins()
      if (admins.length <= 1) {
        return Promise.reject({ response: { status: 400, data: { message: 'At least one admin must remain' } } })
      }
      saveStored('admins', admins.filter((admin) => admin.id !== id))
      return { data: {} }
    }

    const messageMatch = url.match(/^\/api\/messages\/(\d+)$/)
    if (messageMatch) {
      const id = Number(messageMatch[1])
      saveStored('messages', loadMessages().filter((message) => message.id !== id))
      return { data: {} }
    }

    const productMatch = url.match(/^\/api\/products\/(\d+)$/)
    if (productMatch) {
      const id = Number(productMatch[1])
      saveProducts(loadProducts().filter((p) => p.id !== id))
    }
    return { data: {} }
  },
}

export const errorMessage = (err, fallback = 'Something went wrong, please try again') =>
  err?.response?.data?.message || err?.message || fallback

export const imageUrl = (url) => (!url ? null : url)

export const whatsAppUrl = (number, message) => {
  const digits = String(number ?? '').replace(/\D/g, '')
  if (!digits) return null
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${text}`
}

export default api