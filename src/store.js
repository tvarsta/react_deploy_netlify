import { createStore, action, thunk, computed } from 'easy-peasy';
import api from './api/posts';

export default createStore({

    //olemassa olevat tilat
posts: [],
    setPosts: action((state, payload) => {
        state.posts = payload;
    }),
    postTitle: '',
    setPostTitle: action((state, payload) => {
        state.postTitle = payload;
    }),
    postBody: '',
    setPostBody: action((state, payload) => {
        state.postBody = payload;
    }),
    editTitle: '',
    setEditTitle: action((state, payload) => {
        state.editTitle = payload;
    }),
    editBody: '',
    setEditBody: action((state, payload) => {
        state.editBody = payload;
    }),
    search: '',
    setSearch: action((state, payload) => {
        state.search = payload;
    }),
    searchResults: [],
    setSearchResults: action((state, payload) => {
        state.searchResults = payload;
    }),
    postCount: computed((state) => state.posts.length), //uusi
    getPostById: computed((state)=>{
        return (id) => state.posts.find(post => (post.id).toString() === id);
    }),

    savePost: thunk(async(actions, newPost, helpers) => {
        const { posts } = helpers.getState();
        /* NewPosts.js handleSubmit funktiosta*/
        try {
            const response = await api.post('/posts', newPost);
            // handleSubmit funktioon pitää muuttaa tilamuutosten eteen actions.
            actions.setPosts([ ...posts, response.data ]); //response.data pitäisi olla sama kuin newPost
            actions.setPostTitle('');
            actions.setPostBody('');
        } catch (err) {
            console.log(`Error: ${err.message}`);
        }  
    }),

    deletePost: thunk(async(actions, id, helpers) => {
        const { posts } = helpers.getState();
        /* PostPage.js handleDelete funktiosta*/
        try {
            await api.delete(`/posts/${id}`);
            actions.setPosts(posts.filter(post => post.id !== id));
        } catch (err) {
            console.log(`Error: ${err.message}`);
        }  
    }),

    editPost: thunk(async(actions, updatedPost, helpers) => {
        const { posts } = helpers.getState();
        const { id } = updatedPost;
        /* EditPost.js handleEdit funktiosta*/
        try {
          const response= await api.put(`/posts/${id}`, updatedPost);
          actions.setPosts(posts.map(post => post.id === id ? {...response.data} : post));
          actions.setEditTitle('');
          actions.setEditBody('');
        } catch (err) {
           console.log(`Error: ${err.message}`);
        }    
    }),

});