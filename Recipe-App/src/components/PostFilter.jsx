import { useState } from 'react'
import { PostFilter } from './components/PostFilter'
import { PostSorting } from './components/PostSorting'

const [authorFilter, setAuthorFilter] = useState('')
const [tagFilter, setTagFilter] = useState('')
const [sortBy, setSortBy] = useState('likes')
const [sortOrder, setSortOrder] = useState('descending')

;<div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
  <PostFilter field='author' value={authorFilter} onChange={setAuthorFilter} />
  <PostFilter field='tag' value={tagFilter} onChange={setTagFilter} />
  <span>TEST_SORT</span>
  <PostSorting
    fields={['createdAt', 'author', 'likes']}
    value={sortBy}
    onChange={setSortBy}
    orderValue={sortOrder}
    onOrderChange={setSortOrder}
  />
</div>
