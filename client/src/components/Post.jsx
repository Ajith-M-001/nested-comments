import React from "react";
import { usePost } from "../contexts/PostContext";
import { CommentList } from "./CommentList";
import { CommentForm } from "./CommentForm";
import { createComment } from "../services/comments";
import { useAsyncFn } from "../hooks/useAsync";

const Post = () => {
  const { post, rootComments, createLocalComment } = usePost();

  const {
    loading,
    error,
    execute: createCommentFn,
  } = useAsyncFn(createComment);

  function onCommentCreate(message) {
    return createCommentFn({ postId: post.postId, message })
      .then(createLocalComment)
      .catch((err) => {
        console.log(err);
      });
  }
  return (
    <>
      <h1>{post.title}</h1>
      <article>{post.body}</article>
      <h3 className="comments-title">Comments</h3>
      <CommentForm onSubmit={onCommentCreate} loading={loading} error={error} />
      <section>
        {rootComments != null && rootComments?.length > 0 && (
          <CommentList comments={rootComments} />
        )}
      </section>
    </>
  );
};

export { Post };
