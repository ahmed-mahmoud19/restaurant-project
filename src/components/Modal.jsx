import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  const maxWidths = {
    sm: '420px',
    md: '520px',
    lg: '720px',
    xl: '960px',
  }

  return createPortal(
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          backdropFilter: 'blur(4px)',
          WebkitBackdropFilter: 'blur(4px)',
        }}
      />

      <div
        style={{
          position: 'relative',
          backgroundColor: '#ffffff',
          borderRadius: '1rem',
          boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
          width: '100%',
          maxWidth: maxWidths[size],
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid #EBEBEB',
            flexShrink: 0,
          }}
        >
          <h2
            style={{
              fontFamily: "'Cormorant Garant', Georgia, serif",
              fontSize: '1.25rem',
              fontWeight: 600,
              color: '#1A1A1A',
              margin: 0,
            }}
          >
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.375rem',
              borderRadius: '0.75rem',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#888888',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            overflowY: 'auto',
            padding: '1.5rem',
            maxHeight: 'calc(90vh - 74px)',
          }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  )
}