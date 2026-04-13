import Posts from "@/components/Posts";
import { Suspense } from "react";


const PostsPage = () => {

    const postsPomise = fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json());
    return (
        <div>
            <Suspense fallback={<div className="text-3xl">Loading...</div>}>
                <Posts postsPomise={postsPomise} /> 
            </Suspense>
        </div>
    );
};

export default PostsPage;