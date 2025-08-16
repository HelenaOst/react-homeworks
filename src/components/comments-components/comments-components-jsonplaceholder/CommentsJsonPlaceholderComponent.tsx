import {useEffect, useState} from "react";
import type {ICommentJsonplaceholder} from "../../../models/models-jsonplaceholder/ICommentJsonplaceholder.ts";
import {getService} from "../../../services/api.service.ts";
import {CommentComponentJsonplaceholder} from "./CommentComponentJsonplaceholder.tsx";


export const CommentsJsonPlaceholderComponent = () => {
    const [comments, setComments] = useState<ICommentJsonplaceholder[]>([]);

    useEffect(() => {
        getService.getCommentsOfJsonPlaceholder()
        .then(allComments => setComments(allComments));
    }, []);
    return (
        <div>
        <h2>Comments JsonPlaceholder:</h2>
            {comments.map((comment: ICommentJsonplaceholder) => {
                return (
                    <CommentComponentJsonplaceholder key={comment.id} comment={comment} />
                )
            })}
        </div>
    );
};