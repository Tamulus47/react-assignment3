import { Button, Input } from '@heroui/react';
import { useState } from 'react';
import PostNewComment from '../../services/PostNewComment';

export default function PostFootder({
  CallSingelAPI,
  GetAllPostsAPI,
  post,
  PostID,
}) {
  const [IsValue, setIsValue] = useState('');
  const [IsErorr, setIsErorr] = useState(false);
  const [IsLooding, setIsLooding] = useState(false);

  async function submitComment() {
    setIsLooding(true);
    if (IsValue === '') {
      setIsErorr(' Cant Submit Empty Comment');
    } else {
      if (location.pathname.split('/')[1] === 'post-detals') {
        const res = await PostNewComment(IsValue, PostID);
        setIsValue('');
        await CallSingelAPI();
      } else {
        const res = await PostNewComment(IsValue, PostID);
        setIsValue('');
        GetAllPostsAPI();
      }
    }
    setIsLooding(false);
  }

  return (
    <>
      <div className="w-full h-8 flex items-center px-3 my-3">
        <div className="w-full flex justify-end">
          <div className="ml-3 flex text-gray-500">
            <span className='mr-2'>{post.comments.length}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={27}
              height={27}
              viewBox="0 0 24 24"
              fill="none"
              stroke="#838383"
              strokeWidth={2}
              strokeLinecap="square"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="w-full pt-4 border-gray-300 mb-4 px-5 my-3">
        {IsLooding}
        <div className="mt-5 col-span-3 grid grid-cols-4 gap-4">
          <Input
            validate={'bordered'}
            className="col-span-3 text-center overflow-hidden rounded-2xl block"
            placeholder="Comment..."
            value={IsValue}
            onChange={(e) => {
              setIsValue(e.target.value);
              setIsErorr(false);
            }}
            isInvalid={IsErorr}
            errorMessage={IsErorr}
          ></Input>

          <Button
            color="default"
            className="block  col-span-1 "
            isLoading={IsLooding}
            onPress={submitComment}
          >
            Submit
          </Button>
        </div>
      </div>
    </>
  );
}
