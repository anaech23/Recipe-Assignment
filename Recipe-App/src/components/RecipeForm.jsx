import React from 'react'

export function RecipeForm({
  title,
  setTitle,
  imageUrl,
  setImageUrl,
  ingredients,
  setIngredients,
  steps,
  setSteps,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        width: '100%',
        marginBottom: '30px',
        background: '#dbd8d8',
        padding: '20px',
        borderRadius: '8px',
      }}
    >
      <h3>Add a New Recipe</h3>
      <div style={{ marginBottom: '10px' }}>
        <label>Recipe Title:</label>
        <br />
        <input
          type='text'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ width: '100%', padding: '6px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Image URL:</label>
        <br />
        <input
          type='text'
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
          style={{ width: '100%', padding: '6px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Ingredients (comma-separated):</label>
        <br />
        <textarea
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder='e.g. 2 eggs, butter, salt'
          required
          style={{ width: '100%', padding: '6px' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label>Steps (one step per line):</label>
        <br />
        <textarea
          value={steps}
          onChange={(e) => setSteps(e.target.value)}
          placeholder='1. Crack eggs&#10;2. Whisk well'
          required
          style={{ width: '100%', padding: '6px' }}
        />
      </div>
      <button type='submit' style={{ padding: '8px 16px', cursor: 'pointer' }}>
        Add Recipe
      </button>
    </form>
  )
}
