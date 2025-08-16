import type {IPostDummy} from "../../../models/models-dummyjson/IPostDummy.ts";
import {useEffect, useState} from "react";
import {getService} from "../../../services/api.service.ts";
import {PostDummyJsonComponent} from "./PostDummyJsonComponent.tsx";


export const PostsDummyJsonComponent = () => {
    const [posts, setPosts] = useState<IPostDummy[]>([]);

    useEffect(() => {
        getService.getPostsOfDummyJson()
        .then(allPostsOfDummy => setPosts(allPostsOfDummy));
    }, []);
    return (
        <div>
            <h2>Posts DummyJson content:</h2>
            {posts.map((post) => {
                return (
                    <PostDummyJsonComponent key={post.id} post={post}/>
                )
            })}
        </div>
    );
};