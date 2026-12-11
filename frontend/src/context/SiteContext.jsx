import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import api from '../api/client'

const SiteContext = createContext(null)

export function SiteProvider({ children }) {
  const [site, setSite] = useState(null)

  const reload = useCallback(async () => {
    try {
      const { data } = await api.get('/api/site-content')
      setSite(data)
    } catch {
      setSite({})
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  return <SiteContext.Provider value={{ site, reload }}>{children}</SiteContext.Provider>
}

export const useSite = () => useContext(SiteContext)
