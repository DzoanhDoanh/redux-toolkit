import {createAction, createReducer} from '@reduxjs/toolkit'
import type { Post } from '../../types/blog.type'
import { initalPostList } from '../../constants/blog'

interface BlogState {
    postList: Post[]
}
const initialState:BlogState = {
    postList: initalPostList
}
export const addPost = createAction<Post>('blog/addPost')
export const deletePost = createAction<string>('blog/deletePost')
const blogReducer = createReducer(initialState, (builder) => {
    builder.addCase(addPost, (state, action) => {
        state.postList.push(action.payload)
    }).addCase(deletePost, (state, action) => {
        const post = state.postList.find(post => post.id === action.payload)
        if(post){
            state.postList.splice(state.postList.indexOf(post), 1)
        }
    })
})
export default blogReducer