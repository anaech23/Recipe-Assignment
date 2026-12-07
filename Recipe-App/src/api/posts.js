export const getPosts = async (queryParams) => {
  const queryString = queryParams
    ? new URLSearchParams(queryParams).toString()
    : ''
  const url = queryString
    ? `${import.meta.env.VITE_BACKEND_URL}/posts?${queryString}`
    : `${import.meta.env.VITE_BACKEND_URL}/posts`

  const res = await fetch(url)
  if (!res.ok) throw new Error('Failed to fetch posts')
  return await res.json()
}

export const createPost = async (
  post,
  token = localStorage.getItem('token'),
) => {
  const headers = {
    'Content-Type': 'application/json',
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/posts`, {
    method: 'POST',
    headers,
    body: JSON.stringify(post),
  })

  if (!res.ok) throw new Error('Failed to create post')
  return await res.json()
}

export async function likePost(postId) {
  const res = await fetch(
    `${import.meta.env.VITE_BACKEND_URL}/posts/${postId}/like`,
    {
      method: 'PATCH',
    },
  )
  if (!res.ok) {
    throw new Error('Failed to like recipe')
  }
  return await res.json()
}
