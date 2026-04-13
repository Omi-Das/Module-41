import React, { use } from 'react';

const Posts = ({ postsPomise }) => {
    //first bracket e caile postPromise nam ta dite parbo or destructuring kore postPromise nam ta dite parbo
    const posts = use(postsPomise);
    console.log("Posts component rendered with posts:", posts);
    return (
        <div>
            <h2>Posts: {posts.length}</h2>
        </div>
    );
};

export default Posts;