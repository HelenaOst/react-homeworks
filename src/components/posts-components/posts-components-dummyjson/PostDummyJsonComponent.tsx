import type {IPostDummy} from "../../../models/models-dummyjson/IPostDummy.ts";
import type {FC} from "react";


type PostDummyJsonProps = {
    post: IPostDummy;
}

export const PostDummyJsonComponent:FC<PostDummyJsonProps> = ({post}) => {
    return (
        <div>
            <h3>✅{post.id}. {post.title}</h3>
            <p>{post.body}</p>
        </div>
    );
};