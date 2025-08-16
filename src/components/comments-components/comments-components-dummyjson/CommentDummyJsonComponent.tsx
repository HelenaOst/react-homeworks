import type {ICommentDummy} from "../../../models/models-dummyjson/ICommentDummy.ts";
import type {FC} from "react";


type CommentDummyJsonProps = {
    comment: ICommentDummy;
}

export const CommentDummyJsonComponent:FC<CommentDummyJsonProps> = ({comment}) => {
    return (
        <div>
            <h3>✅{comment.id}. {comment.user.username}</h3>
            <p>{comment.body}</p>
        </div>
    );
};