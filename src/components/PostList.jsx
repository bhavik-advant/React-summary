
import { useLoaderData } from "react-router-dom";
import Post from "./Post";
import classes from './PostsList.module.css'
import { useEffect, useState } from 'react';

export default function PostList() {
    const posts = useLoaderData();
    // const [posts, setPosts] = useState([]);
    // const [isFetching , setIsFetching] = useState(false);

        // async function fetchPosts() {
        //     setIsFetching(true);
            // const response = await fetch("http://localhost:8080/posts");
            // const resData = await response.json();
        //     setPosts(resData.posts);
        //     setIsFetching(false);
        // }
        // fetchPosts();

    function addPostHandler(postData) {
       
        setPosts((prevPosts) => [postData, ...prevPosts]);
    }

    return (
        <>
       
            {posts.length > 0 && (
                <ul className={classes.posts}>
                    {posts.map((post) => (
                        <Post key={post.id} id={post.id} author={post.author} body={post.body} />
                    ))}
                </ul>
            )}
            {posts.length === 0 && <div style={{ textAlign: 'center', color: 'white' }}><h2>There are no posts yet.</h2></div>}
            {/* {isFetching && <div style={{ textAlign: 'center', color: 'white' }}><h2>Loading posts...</h2></div>} */}
        </>
    )
}