import { useState, useMemo } from 'react'
import { PostSorting } from './PostSorting'

export function PostFeed({ posts }) {
  const [sortBy, setSortBy] = useState('likes')
  const [sortOrder, setSortOrder] = useState('descending')

  const sortedPosts = useMemo(() => {
    const copy = [...posts]
    const direction = sortOrder === 'ascending' ? 1 : -1

    copy.sort((a, b) => {
      const aVal = a[sortBy]
      const bVal = b[sortBy]

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return (aVal - bVal) * direction
      }

      return String(aVal ?? '').localeCompare(String(bVal ?? '')) * direction
    })

    return copy
  }, [posts, sortBy, sortOrder])

  return (
    <div>
      <PostSorting
        fields={['createdAt', 'likes']}
        value={sortBy}
        onChange={setSortBy}
        orderValue={sortOrder}
        onOrderChange={setSortOrder}
      />

      <ul>
        {sortedPosts.map((post) => (
          <li key={post.id}>
            {post.title} — {post.likes ?? 0} likes
          </li>
        ))}
      </ul>
    </div>
  )
}
