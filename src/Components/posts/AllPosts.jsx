import PostHeader from './PostHeader';
import PostFootder from './PostFootder';
import PostBody from './PostBody';
import PostEdit from './PostEdit';
import PostComments from './PostComments';
import { Button } from '@heroui/react';
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from "react-router-dom";

export default function AllPosts({
  CallSingelAPI,
  GetAllPostsAPI,
  post,
  commentLimits,
}) {
  const [CommentsOfDetalsPage, setCommentsOfDetalsPage] = useState(2);
  const [Islooding, setIslooding] = useState(false);
  const [SwitchEditMode, setSwitchEditMode] = useState(false);
  const [EditText, setEditText] = useState(post.body);
  const [EditImage, setEditImage] = useState(null);
  const [PreviewImageURL, setPreviewImageURL] = useState(post.image || null);
  const [EditLoading, setEditLoading] = useState(false);
  const location = useLocation();
  const Navigate = useNavigate();

  function AddMoreComments() {
    setIslooding(true);

    setTimeout(() => {
      setIslooding(false);
      setCommentsOfDetalsPage(CommentsOfDetalsPage + 2);
    }, 200);
  }

  return (
    <>
      <div className=" md:w-3/4 lg:w-2/4  mx-auto rounded-md shadow-md h-auto py-3 px-3 my-5">
        <PostHeader
          userinfo={post.user}
          GetAllPostsAPI={GetAllPostsAPI}
          PostID={post._id}
          date={post.createdAt}
          setSwitchEditMode={setSwitchEditMode}
        />

        {SwitchEditMode ? (
          <PostEdit
            post={post}
            EditText={EditText}
            setEditText={setEditText}
            EditImage={EditImage}
            setEditImage={setEditImage}
            PreviewImageURL={PreviewImageURL}
            setPreviewImageURL={setPreviewImageURL}
            setSwitchEditMode={setSwitchEditMode}
            GetAllPostsAPI={GetAllPostsAPI}
            EditLoading={EditLoading}
            setEditLoading={setEditLoading}
          />
        ) : (
          <PostBody post={post} />
        )}

        <PostFootder
          CallSingelAPI={CallSingelAPI}
          post={post}
          GetAllPostsAPI={GetAllPostsAPI}
          PostID={post._id}
        />

        {post.comments
          .slice(0, commentLimits ?? CommentsOfDetalsPage)
          .map((comment) => (
            <PostComments
              CallSingelAPI={CallSingelAPI}
              GetAllPostsAPI={GetAllPostsAPI}
              key={comment._id}
              CommentDetals={comment}
            />
          ))}

        <div className="text-center my-5">
          {!commentLimits && post.comments.length >= CommentsOfDetalsPage && (
            <Button isLoading={Islooding} onPress={AddMoreComments}>
              Loode More Comments
            </Button>
          )}
        </div>

        {!location.pathname.startsWith("/post-detals") && post.comments.length > 1 && (
          <button
            onClick={() => Navigate('/post-detals/' + post.id)}
            className="flex flex-row justify-center items-center w-fit mx-auto space-x-3"
          >
            <span className="font-semibold text-lg text-gray-600">Show More...</span>
          </button>
        )}
      </div>
    </>
  );
}
