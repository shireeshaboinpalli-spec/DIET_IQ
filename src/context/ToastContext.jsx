import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(null);

let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const toast = useCallback((msg) => {
    const id = nextId++;
    setToasts((list) => [...list, { id, msg, show: false }]);

    requestAnimationFrame(() => {
      setToasts((list) => list.map((t) => (t.id === id ? { ...t, show: true } : t)));
    });

    const hideTimer = setTimeout(() => {
      setToasts((list) => list.map((t) => (t.id === id ? { ...t, show: false } : t)));
      const removeTimer = setTimeout(() => {
        setToasts((list) => list.filter((t) => t.id !== id));
      }, 250);
      timers.current.set(`${id}-remove`, removeTimer);
    }, 2400);
    timers.current.set(`${id}-hide`, hideTimer);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toast-host">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item${t.show ? ' show' : ''}`}>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
