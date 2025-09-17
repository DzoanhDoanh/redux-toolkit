import {
  createAction,
  createReducer,
  createSlice,
  nanoid,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { Post } from "../../types/blog.type";
import { initalPostList } from "../../constants/blog";

interface BlogState {
  postList: Post[];
  editingPost: Post | null;
}
const initialState: BlogState = {
  postList: initalPostList,
  editingPost: null,
};
// export const addPost = createAction<Post>("blog/addPost");
// export const deletePost = createAction<string>("blog/deletePost");
// export const startEditingPost = createAction<string>("/blog/startEditingPost");
// export const cancelEditingPost = createAction("/blog/cancelEditingPost");
// export const finishEditingPost = createAction<Post>("/blog/finishEditingPost");

const blogSlice = createSlice({
  name: "blog",
  initialState: initialState,
  reducers: {
    addPost: {
      reducer: (state, action: PayloadAction<Post>) => {
        state.postList.push(action.payload);
      },
      prepare: (post: Omit<Post, "id">) => {
        return { payload: { ...post, id: nanoid() } };
      },
    },
    deletePost: (state, action: PayloadAction<string>) => {
      const post = state.postList.find((post) => post.id === action.payload);
      if (post) {
        state.postList.splice(state.postList.indexOf(post), 1);
      }
    },
    startEditingPost: (state, action: PayloadAction<string>) => {
      const postId = action.payload;
      const foundPost =
        state.postList.find((post) => post.id === postId) || null;
      state.editingPost = foundPost;
    },
    cancelEditingPost: (state) => {
      state.editingPost = null;
    },
    finishEditingPost: (state, action: PayloadAction<Post>) => {
      const postId = action.payload.id;
      state.postList.some((post, index) => {
        if (post.id === postId) {
          state.postList[index] = action.payload;
          state.editingPost = null;
          return true;
        }
        return false;
      });
    },
  },
});

export const {addPost, cancelEditingPost, deletePost, finishEditingPost, startEditingPost} = blogSlice.actions
const blogReducer = blogSlice.reducer
export default blogReducer;

// // 1. 使用 createReducer
// const blogReducer = createReducer(initialState, (builder) => {
//   builder
//     .addCase(addPost, (state, action) => {
//       state.postList.push(action.payload);
//     })
//     .addCase(deletePost, (state, action) => {
//       const post = state.postList.find((post) => post.id === action.payload);
//       if (post) {
//         state.postList.splice(state.postList.indexOf(post), 1);
//       }
//     })
//     .addCase(startEditingPost, (state, action) => {
//       const postId = action.payload;
//       const foundPost =
//         state.postList.find((post) => post.id === postId) || null;
//       state.editingPost = foundPost;
//     })
//     .addCase(cancelEditingPost, (state) => {
//       state.editingPost = null;
//     })
//     .addCase(finishEditingPost, (state, action) => {
//       const postId = action.payload.id;
//       state.postList.some((post, index) => {
//         if (post.id === postId) {
//           state.postList[index] = action.payload;
//           state.editingPost = null;
//           return true;
//         }
//         return false;
//       });
//     });
// });
// export default blogReducer;

