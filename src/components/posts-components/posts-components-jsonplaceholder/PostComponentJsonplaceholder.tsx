import type {IPostJsonplaceholder} from "../../../models/models-jsonplaceholder/IPostJsonplaceholder.ts";
import type {FC} from "react";

type PostJsonplaceholderProps = {
    post: IPostJsonplaceholder
}

export const PostComponentJsonplaceholder:FC<PostJsonplaceholderProps> =  ({post}) => {
    return (
        <div>
            <h3>✅{post.id}. {post.title}</h3>
            <p>{post.body}</p>
        </div>
    );
};