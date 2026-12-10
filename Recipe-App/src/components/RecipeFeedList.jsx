import React from 'react'

export function RecipeFeed({ recipes, onOpenRecipe, onLike }) {
  return (
    <div style={{ width: '100%' }}>
      {recipes.map((recipe) => {
        const recipeId = recipe._id || recipe.id
        const likesCount = Number(recipe.likes) || 0
        const hasLikes = likesCount > 0

        return (
          <div
            key={recipeId}
            style={{
              border: '1px solid #444',
              padding: '15px',
              marginBottom: '15px',
              borderRadius: '8px',
              background: '#dbd8d8',
              width: '100%',
              boxSizing: 'border-box',
            }}
          >
            <h3
              onClick={() => onOpenRecipe(recipeId)}
              style={{ cursor: 'pointer' }}
            >
              {recipe.title}
            </h3>
            {recipe.imageUrl && (
              <img
                src={recipe.imageUrl}
                alt={recipe.title}
                style={{
                  maxWidth: '200px',
                  display: 'block',
                  marginBottom: '10px',
                }}
              />
            )}
            <p>
              <strong>Author:</strong> {recipe.authorName || 'Anonymous'}
            </p>
            <p>
              <strong>Ingredients:</strong>
            </p>
            <ul>
              {(recipe.ingredients || []).map((ing, idx) => (
                <li key={idx}>{ing}</li>
              ))}
            </ul>
            <p>
              <strong>Steps:</strong>
            </p>
            <ol>
              {(recipe.steps || []).map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <button
              type='button'
              onClick={() => onLike(recipeId)}
              style={{
                backgroundColor: hasLikes ? '#222222' : '#ffffff',
                color: hasLikes ? '#ffffff' : '#000000',
                border: '1px solid #222222',
                borderRadius: '4px',
                padding: '6px 12px',
                cursor: 'pointer',
              }}
            >
              Like ({likesCount})
            </button>
          </div>
        )
      })}
    </div>
  )
}
