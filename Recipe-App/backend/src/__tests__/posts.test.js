import mongoose from 'mongoose'
import { describe, expect, test, beforeEach } from '@jest/globals'
import '../db/models/User.js'
import {
  createPost,
  listAllPosts,
  listPostsByAuthor,
  getPostById,
  updatePost,
  deletePost,
} from '../services/posts.js'
import { Recipe } from '../db/models/Recipe.js'

const sampleAuthorId = new mongoose.Types.ObjectId()

const samplePosts = [
  {
    title: 'Learning Redux',
    author: sampleAuthorId,
    authorName: 'Daniel Bugl',
    ingredients: ['1 cup flour'],
    steps: ['Mix ingredients'],
    imageUrl: 'https://example.com/1.jpg',
  },
  {
    title: 'Learn React Hooks',
    author: sampleAuthorId,
    authorName: 'Daniel Bugl',
    ingredients: ['2 eggs'],
    steps: ['Whisk eggs'],
    imageUrl: 'https://example.com/2.jpg',
  },
  {
    title: 'Full-Stack React Projects',
    author: sampleAuthorId,
    authorName: 'Daniel Bugl',
    ingredients: ['1 tbsp oil'],
    steps: ['Heat oil'],
    imageUrl: 'https://example.com/3.jpg',
  },
  {
    title: 'Guide to TypeScript',
    author: sampleAuthorId,
    authorName: 'Daniel Bugl',
    ingredients: ['1 cup water'],
    steps: ['Boil water'],
    imageUrl: 'https://example.com/4.jpg',
  },
]

let createdSamplePosts = []

beforeEach(async () => {
  await Recipe.deleteMany({})
  createdSamplePosts = []
  for (const post of samplePosts) {
    const createdPost = new Recipe(post)
    createdSamplePosts.push(await createdPost.save())
  }
})

describe('getting a post', () => {
  test('should return the full post', async () => {
    const post = await getPostById(createdSamplePosts[0]._id)
    expect(post._id).toEqual(createdSamplePosts[0]._id)
    expect(post.title).toEqual(createdSamplePosts[0].title)
  })
  test('should fail if the id does not exist', async () => {
    const post = await getPostById('000000000000000000000000')
    expect(post).toEqual(null)
  })
})

describe('updating posts', () => {
  test('should update the specified property', async () => {
    await updatePost(createdSamplePosts[0]._id, {
      title: 'Updated Recipe Title',
    })
    const updatedPost = await Recipe.findById(createdSamplePosts[0]._id)
    expect(updatedPost.title).toEqual('Updated Recipe Title')
  })
  test('should not update other properties', async () => {
    await updatePost(createdSamplePosts[0]._id, {
      title: 'Updated Recipe Title',
    })
    const updatedPost = await Recipe.findById(createdSamplePosts[0]._id)
    expect(updatedPost.ingredients).toEqual(['1 cup flour'])
  })
  test('should fail if the id does not exist', async () => {
    const post = await updatePost('000000000000000000000000', {
      title: 'Updated Recipe Title',
    })
    expect(post).toEqual(null)
  })
})

describe('deleting posts', () => {
  test('should remove the post from the database', async () => {
    const result = await deletePost(createdSamplePosts[0]._id)
    expect(result.deletedCount).toEqual(1)
    const deletedPost = await Recipe.findById(createdSamplePosts[0]._id)
    expect(deletedPost).toEqual(null)
  })
  test('should fail if the id does not exist', async () => {
    const result = await deletePost('000000000000000000000000')
    expect(result.deletedCount).toEqual(0)
  })
})

describe('listing posts', () => {
  test('should return all posts', async () => {
    const posts = await listAllPosts()
    expect(posts.length).toEqual(createdSamplePosts.length)
  })
  test('should take into account provided sorting options', async () => {
    const posts = await listAllPosts({
      sortBy: '_id',
      sortOrder: 'ascending',
    })
    expect(posts.length).toEqual(createdSamplePosts.length)
  })
  test('should be able to filter posts by author', async () => {
    const posts = await listPostsByAuthor(sampleAuthorId)
    expect(posts.length).toBe(4)
  })
})

describe('creating posts', () => {
  test('with all parameters should succeed', async () => {
    const post = {
      title: 'Hello Mongoose!',
      author: sampleAuthorId,
      authorName: 'Daniel Bugl',
      ingredients: ['1 cup sugar'],
      steps: ['Stir well'],
      imageUrl: 'https://example.com/hello.jpg',
    }
    const createdPost = await createPost(post)
    expect(createdPost._id).toBeInstanceOf(mongoose.Types.ObjectId)
    const foundPost = await Recipe.findById(createdPost._id)
    expect(foundPost).toEqual(expect.objectContaining(post))
  })
  test('without title should fail', async () => {
    const post = {
      author: sampleAuthorId,
      authorName: 'Daniel Bugl',
      ingredients: ['1 cup sugar'],
      steps: ['Stir well'],
      imageUrl: 'https://example.com/no-title.jpg',
    }
    await expect(createPost(post)).rejects.toThrow(
      mongoose.Error.ValidationError,
    )
  })
  test('without required recipe fields should fail', async () => {
    const post = {
      title: 'Only a title',
    }
    await expect(createPost(post)).rejects.toThrow(
      mongoose.Error.ValidationError,
    )
  })
})
