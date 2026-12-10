import React from 'react'

export function RecipeDetail({ recipe, onBack, onLike }) {
  if (!recipe) {
    return (
      <div
        style={{
          border: '1px solid #444',
          padding: '20px',
          borderRadius: '8px',
          background: '#dbd8d8',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <button
          type='button'
          onClick={onBack}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            marginBottom: '15px',
          }}
        >
          ← Back to All Recipes
        </button>
        <p>Loading recipe...</p>
      </div>
    )
  }

  const recipeId = recipe._id || recipe.id
  const likesCount = Number(recipe.likes) || 0
  const hasLikes = likesCount > 0

  return (
    <div
      style={{
        border: '1px solid #444',
        padding: '20px',
        borderRadius: '8px',
        background: '#dbd8d8',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <button
        type='button'
        onClick={onBack}
        style={{
          padding: '6px 12px',
          cursor: 'pointer',
          marginBottom: '15px',
        }}
      >
        ← Back to All Recipes
      </button>

      <div>
        <h2>{recipe.title}</h2>
        {recipe.imageUrl && (
          <img
            src={recipe.imageUrl}
            alt={recipe.title}
            style={{
              maxWidth: '300px',
              display: 'block',
              marginBottom: '12px',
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
    </div>
  )
}
