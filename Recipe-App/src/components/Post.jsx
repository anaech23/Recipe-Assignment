import { useState } from 'react'
import PropTypes from 'prop-types'
import { likePost } from '../api/posts.js'

export function Post({ _id, title, imageUrl, ingredients, author, likes }) {
  const [likeCount, setLikeCount] = useState(likes ?? 0)

  async function handleLike() {
    const updatedPost = await likePost(_id)
    setLikeCount(updatedPost.likes)
  }

  return (
    <article
      style={{
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '15px',
        backgroundColor: '#fff',
      }}
    >
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          style={{
            width: '180px',
            height: '180px',
            objectFit: 'cover',
            borderRadius: '4px',
          }}
        />
      )}

      <h3 style={{ marginTop: '10px', marginBottom: '10px' }}>{title}</h3>

      <div>
        <strong>Ingredients:</strong>
        <ul style={{ paddingLeft: '20px', marginTop: '5px' }}>
          {ingredients &&
            ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
        </ul>
      </div>

      {author && (
        <em>
          <br />
          Written by{' '}
          <strong>
            {typeof author === 'object' ? author.username : author}
          </strong>
        </em>
      )}

      <button type='button' onClick={handleLike}>
        Like ({likeCount})
      </button>
    </article>
  )
}

Post.propTypes = {
  _id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  imageUrl: PropTypes.string,
  ingredients: PropTypes.arrayOf(PropTypes.string).isRequired,
  author: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.shape({
      username: PropTypes.string.isRequired,
    }),
  ]),
  likes: PropTypes.number,
}
