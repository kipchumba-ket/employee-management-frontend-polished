import React, { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext()
export function useToast(){ return useContext(ToastContext) }

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const push = useCallback((message, type='info', timeout=3500) => {
    const id = Date.now().toString()
    setToasts(t => [...t, { id, message, type }])
    setTimeout(() => {
      setToasts(t => t.filter(x => x.id !== id))
    }, timeout)
  }, [])

  const value = { push }

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div aria-live="polite" className="fixed right-4 bottom-6 flex flex-col gap-3 z-50">
        {toasts.map(t => (
          <div key={t.id} className={`px-4 py-3 rounded shadow-lg ${t.type === 'error' ? 'bg-red-600 text-white' : 'bg-indigo-600 text-white'}`}>
            {t.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
