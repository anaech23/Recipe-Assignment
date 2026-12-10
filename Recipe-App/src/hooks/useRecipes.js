import { useState, useEffect, useCallback } from 'react'
import { io } from 'socket.io-client'
import { likePost } from '../api/posts.js'

const SOCKET_URL =
  'https://fantastic-dollop-5gp69x67qx4gc9r5-3000.app.github.dev'

function normalizeRecipe(raw) {
  if (!raw || typeof raw !== 'object') return null
  const id = raw._id || raw.id
  if (!id) return null

  const normalizedIngredients = Array.isArray(raw.ingredients)
    ? raw.ingredients
    : typeof raw.ingredients === 'string'
      ? raw.ingredients
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      : []

  const normalizedSteps = Array.isArray(raw.steps)
    ? raw.steps
    : typeof raw.steps === 'string'
      ? raw.steps
          .split('\n')
          .map((item) => item.trim())
          .filter(Boolean)
      : []

  return {
    ...raw,
    _id: raw._id || id,
    id,
    title: raw.title || 'Untitled Recipe',
    imageUrl: raw.imageUrl || raw.image_url || '',
    authorName:
      raw.authorName ||
      raw.author?.username ||
      raw.author?.name ||
      (typeof raw.author === 'string' ? raw.author : '') ||
      'Anonymous',
    ingredients: normalizedIngredients,
    steps: normalizedSteps,
    likes: Number(raw.likes) || 0,
  }
}

export function useRecipes(token) {
  const [recipes, setRecipes] = useState([])
  const [title, setTitle] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [ingredients, setIngredients] = useState('')
  const [steps, setSteps] = useState('')
  const [popupRecipe, setPopupRecipe] = useState(null)

  const upsertRecipe = useCallback((rawRecipe) => {
    const clean = normalizeRecipe(rawRecipe)
    if (!clean) return null

    setRecipes((prev) => {
      const idx = prev.findIndex(
        (item) => String(item._id || item.id) === String(clean.id),
      )
      if (idx === -1) {
        return [clean, ...prev]
      }
      const existing = prev[idx]
      const merged = {
        ...existing,
        ...clean,
        title: clean.title !== 'Untitled Recipe' ? clean.title : existing.title,
        imageUrl: clean.imageUrl || existing.imageUrl,
        authorName:
          clean.authorName !== 'Anonymous'
            ? clean.authorName
            : existing.authorName,
        ingredients:
          clean.ingredients.length > 0
            ? clean.ingredients
            : existing.ingredients,
        steps: clean.steps.length > 0 ? clean.steps : existing.steps,
      }
      const next = [...prev]
      next[idx] = merged
      return next
    })

    return clean
  }, [])

  const fetchRecipeById = useCallback(
    async (recipeId) => {
      if (!recipeId) return null
      try {
        const res = await fetch(`/api/v1/posts/${recipeId}`)
        if (!res.ok) {
          throw new Error(`Failed to fetch recipe ${recipeId}: ${res.status}`)
        }
        const data = await res.json()
        const doc = data?.post || data?.recipe || data
        return upsertRecipe(doc)
      } catch (err) {
        console.error('Error fetching recipe by id:', err)
        return null
      }
    },
    [upsertRecipe],
  )

  useEffect(() => {
    fetch('/api/v1/posts')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch recipes: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        const list = Array.isArray(data)
          ? data
          : Array.isArray(data?.posts)
            ? data.posts
            : []
        setRecipes(list.map(normalizeRecipe).filter(Boolean))
      })
      .catch((err) => console.error('Error fetching recipes:', err))
  }, [])

  useEffect(() => {
    const socket = io(SOCKET_URL)

    socket.on('recipe:created', (newRecipe) => {
      const clean = upsertRecipe(newRecipe)
      if (!clean) return

      setPopupRecipe({
        id: clean.id,
        title: clean.title,
      })
    })

    return () => {
      socket.off('recipe:created')
      socket.disconnect()
    }
  }, [upsertRecipe])

  const handleCreateRecipe = async (e) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/v1/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          imageUrl,
          ingredients: ingredients
            .split(',')
            .map((i) => i.trim())
            .filter(Boolean),
          steps: steps
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
        }),
      })

      if (!response.ok) throw new Error('Failed to create recipe')

      const createdData = await response.json()
      const createdDoc = createdData?.post || createdData?.recipe || createdData
      upsertRecipe(createdDoc)

      setTitle('')
      setImageUrl('')
      setIngredients('')
      setSteps('')
    } catch (err) {
      console.error(err)
      alert('Failed to create recipe. Please try again.')
    }
  }

  const handleLike = async (recipeId) => {
    try {
      const updatedPost = await likePost(recipeId)
      const doc = updatedPost?.post || updatedPost?.recipe || updatedPost
      upsertRecipe(doc)
    } catch (err) {
      console.error('Error liking recipe:', err)
    }
  }

  return {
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
  }
}
