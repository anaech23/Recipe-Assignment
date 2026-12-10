import React from 'react'

export function RecipePopup({ popupRecipe, onOpenRecipe }) {
  if (!popupRecipe) return null

  return (
    <div
      role='button'
      tabIndex={0}
      onClick={() => onOpenRecipe(popupRecipe.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onOpenRecipe(popupRecipe.id)
      }}
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        backgroundColor: '#1f2937',
        color: '#ffffff',
        padding: '14px 18px',
        borderRadius: '10px',
        border: '2px solid #ffffff',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
        cursor: 'pointer',
        zIndex: 1000,
        maxWidth: '320px',
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>
        New Recipe Added!
      </div>
      <div>{popupRecipe.title}</div>
      <div style={{ fontSize: '0.85em', marginTop: '6px', opacity: 0.9 }}>
        Click here to open recipe page →
      </div>
    </div>
  )
}
