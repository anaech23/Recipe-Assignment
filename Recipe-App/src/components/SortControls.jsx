import React from 'react'

export function SortControls({ sortBy, setSortBy, sortOrder, setSortOrder }) {
  const unchosenStyle = {
    backgroundColor: '#222222',
    color: '#ffffff',
    border: '1px solid #555555',
    borderRadius: '4px',
    padding: '4px 8px',
    cursor: 'pointer',
  }

  const chosenStyle = {
    backgroundColor: '#3a3a3a',
    color: '#ffffff',
    border: '1px solid #ffffff',
    borderRadius: '4px',
    padding: '4px 8px',
    cursor: 'pointer',
  }

  return (
    <div
      style={{
        marginBottom: '15px',
        padding: '10px 15px',
        borderRadius: '8px',
        background: '#dbd8d8',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      <label htmlFor='sortBy'>Sort By: </label>
      <select
        name='sortBy'
        id='sortBy'
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        style={sortBy ? chosenStyle : unchosenStyle}
      >
        <option value='authorName' style={sortBy === 'authorName' ? chosenStyle : unchosenStyle}>
          Author Name
        </option>
        <option value='likes' style={sortBy === 'likes' ? chosenStyle : unchosenStyle}>
          Likes
        </option>
      </select>
      {' / '}
      <label htmlFor='sortOrder'>Sort Order: </label>
      <select
        name='sortOrder'
        id='sortOrder'
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        style={sortOrder ? chosenStyle : unchosenStyle}
      >
        <option value='ascending' style={sortOrder === 'ascending' ? chosenStyle : unchosenStyle}>
          ascending
        </option>
        <option value='descending' style={sortOrder === 'descending' ? chosenStyle : unchosenStyle}>
          descending
        </option>
      </select>
    </div>
  )
}