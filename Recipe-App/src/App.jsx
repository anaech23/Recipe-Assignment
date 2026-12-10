import React, { useState, useEffect } from 'react'
import { useAuth } from './hooks/useAuth.js'
import { useRecipes } from './hooks/useRecipes.js'
import { Auth } from './components/Auth.jsx'
import { RecipeDetail } from './components/RecipeDetail.jsx'
import { RecipeFeed } from './components/RecipeFeedList.jsx'
import { RecipePopup } from './components/RecipePopup.jsx'
import { SortControls } from './components/SortControls.jsx'
import { RecipeForm } from './components/RecipeForm.jsx'

const boxStyle = {
  border: '2px solid #ffffff',
  padding: '10px 20px',
  borderRadius: '8px',
  display: 'inline-block',
  backgroundColor: 'rgba(255, 255, 255, 0.4)',
  color: '#080808',
  textAlign: 'center',
}

export function App() {
  const [sortBy, setSortBy] = useState('likes')
  const [sortOrder, setSortOrder] = useState('descending')
  const [selectedRecipeId, setSelectedRecipeId] = useState(() => {
    const match = window.location.pathname.match(/^\/recipes\/([^/]+)$/)
    return match ? match[1] : null
  })

  const auth = useAuth()
  const {
    recipes,
    title,
    setTitle,
    imageUrl,
    setImageUrl,
    ingredients,
    setIngredients,
    steps,
    setSteps,
    popupRecipe,
    setPopupRecipe,
    handleCreateRecipe,
    handleLike,
    fetchRecipeById,
  } = useRecipes(auth.token)

  useEffect(() => {
    const onPopState = () => {
      const match = window.location.pathname.match(/^\/recipes\/([^/]+)$/)
      setSelectedRecipeId(match ? match[1] : null)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    if (selectedRecipeId) {
      fetchRecipeById(selectedRecipeId)
    }
  }, [selectedRecipeId, fetchRecipeById])

  const openRecipePage = (recipeId) => {
    setPopupRecipe(null)
    setSelectedRecipeId(recipeId)
    window.history.pushState({}, '', `/recipes/${recipeId}`)
    fetchRecipeById(recipeId)
  }

  const goHome = () => {
    setSelectedRecipeId(null)
    window.history.pushState({}, '', '/')
  }

  const sortedRecipes = [...recipes].sort((a, b) => {
    const dir = sortOrder === 'ascending' ? 1 : -1
    if (sortBy === 'likes') {
      return ((Number(a.likes) || 0) - (Number(b.likes) || 0)) * dir
    }
    return (
      String(a.authorName ?? 'Anonymous').localeCompare(
        String(b.authorName ?? 'Anonymous'),
        undefined,
        { sensitivity: 'base' },
      ) * dir
    )
  })

  const activeRecipe = selectedRecipeId
    ? recipes.find((r) => String(r._id || r.id) === String(selectedRecipeId))
    : null

  return (
    <div
      style={{
        padding: '20px',
        fontFamily: 'Lobster',
        color: '#0e0d0d',
        minHeight: '100vh',
        width: '100%',
        boxSizing: 'border-box',
        position: 'relative',
      }}
    >
      <img
        src='https://wallpaperaccess.com/full/680047.jpg'
        alt='Background'
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          objectFit: 'cover',
          zIndex: -1,
        }}
      />

      <RecipePopup popupRecipe={popupRecipe} onOpenRecipe={openRecipePage} />

      <div style={{ position: 'absolute', top: '20px', right: '20px' }}>
        {!auth.token ? (
          <Auth
            onLogin={(newToken) => {
              if (newToken) auth.setToken(newToken)
            }}
          />
        ) : (
          <button
            onClick={auth.handleLogout}
            style={{ padding: '6px 12px', cursor: 'pointer' }}
          >
            Log Out
          </button>
        )}
      </div>

      <div
        style={{
          maxWidth: '600px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <h1
          onClick={goHome}
          style={{ ...boxStyle, marginBottom: '30px', cursor: 'pointer' }}
        >
          Recipe Share!
        </h1>

        {selectedRecipeId ? (
          <RecipeDetail
            recipe={activeRecipe}
            onBack={goHome}
            onLike={handleLike}
          />
        ) : (
          <>
            {auth.token && (
              <RecipeForm
                title={title}
                setTitle={setTitle}
                imageUrl={imageUrl}
                setImageUrl={setImageUrl}
                ingredients={ingredients}
                setIngredients={setIngredients}
                steps={steps}
                setSteps={setSteps}
                onSubmit={handleCreateRecipe}
              />
            )}
            <h2 style={{ ...boxStyle, marginBottom: '20px' }}>Recipe Feed</h2>
            <SortControls
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
            />
            <RecipeFeed
              recipes={sortedRecipes}
              onOpenRecipe={openRecipePage}
              onLike={handleLike}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default App
