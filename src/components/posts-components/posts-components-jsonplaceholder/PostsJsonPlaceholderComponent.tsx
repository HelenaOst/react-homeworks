import {useEffect, useState} from "react";
import type {IPostJsonplaceholder} from "../../../models/models-jsonplaceholder/IPostJsonplaceholder.ts";
import {getService} from "../../../services/api.service.ts";
import {PostComponentJsonplaceholder} from "./PostComponentJsonplaceholder.tsx";


export const PostsJsonPlaceholderComponent = () => {
    const [posts, setPosts] = useState<IPostJsonplaceholder[]>([]);

    useEffect(() => {
        getService.getPostsOfJsonPlaceholder()
        .then(allPostsJsonplaceholder => setPosts(allPostsJsonplaceholder));
    }, []);

    return (
        <div>
            <h2>POSTS of JSONplaceholder:</h2>
            {posts.map((post) => {
                return (
                    <div>
                        <PostComponentJsonplaceholder key={post.id} post={post}/>
                    </div>
                )
            })}
        </div>
    );
};