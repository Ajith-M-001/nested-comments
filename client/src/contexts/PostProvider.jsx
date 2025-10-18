import { useEffect, useMemo, useState } from "react";
import { useAsync } from "../hooks/useAsync";
import { getPost } from "../services/posts";
import { useParams } from "react-router";
import { PostContext } from "./PostContext";

const PostProvider = ({ children }) => {
  const { postId } = useParams();
  const {
    loading,
    error,
    value: post,
  } = useAsync(() => getPost(postId), [postId]);
  const [comments, setComments] = useState([]);
  console.log(comments, "sfdasfasdfasd");

  const commentsByParentId = useMemo(() => {
    if (!comments || comments.length === 0) return {};
    const group = {};
    comments.forEach((comment) => {
      group[comment.parentId] = group[comment.parentId] || [];
      group[comment.parentId].push(comment);
    });
    return group;
  }, [comments]);

  function getReplies(parentId) {
    return commentsByParentId[parentId] || [];
  }

  useEffect(() => {
    if (post?.comments == null) return;
    setComments(post.comments);
  }, [post?.comments]);

  function createLocalComment(comment) {
    setComments((prevComments) => {
      return [comment, ...prevComments];
    });
  }

  function updateLocalComment(commentId, message) {
    setComments((prevComments) => {
      return prevComments.map((comment) => {
        if (comment.id === commentId) {
          return { ...comment, message };
        }
        return comment;
      });
    });
  }

  function deleteLocalComment(commentId) {
    setComments((prevComments) => {
      return prevComments.filter((comment) => comment.id !== commentId);
    });
  }

  function toggleLocalCommentLike(id, addLike) {
    setComments((prevComments) => {
      return prevComments.map((comment) => {
        if (id === comment.id) {
          if (addLike) {
            return {
              ...comment,
              likeCount: comment.likeCount + 1,
              likedByMe: true,
            };
          } else {
            return {
              ...comment,
              likeCount: comment.likeCount - 1,
              likedByMe: false,
            };
          }
        } else {
          return comment;
        }
      });
    });
  }

  return (
    <PostContext.Provider
      value={{
        post: { postId, ...post },
        rootComments: commentsByParentId[null] || [],
        getReplies,
        createLocalComment,
        updateLocalComment,
        deleteLocalComment,
        toggleLocalCommentLike,
      }}
    >
      {loading ? (
        <h1>Loading</h1>
      ) : error ? (
        <h1 className="error-msg">{error}</h1>
      ) : (
        children
      )}
    </PostContext.Provider>
  );
};

export { PostProvider };
