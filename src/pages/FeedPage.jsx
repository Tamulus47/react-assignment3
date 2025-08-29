import { useEffect, useState } from 'react';
import GetFeedAPI from '../services/GetFeedAPI.js';
import AllPosts from '../Components/posts/AllPosts';
import LoodingPage from '../Components/LoodingPage';
import CreatPost from '../Components/CreatPost';

export default function FeedPage() {
  const [Posts, setPosts] = useState(null);

  async function GetAllPostsAPI() {
    const res = await GetFeedAPI();
    setPosts(res.posts);
  }

  useEffect(() => {
    GetAllPostsAPI();
  }, []);

  return (
    <>
      <CreatPost GetAllPostsAPI={GetAllPostsAPI} />
      {Posts ? (
        Posts.map((post) => (
          <AllPosts
            key={post.id}
            post={post}
            GetAllPostsAPI={GetAllPostsAPI}
            commentLimits={1}
          />
        ))
      ) : (
        <LoodingPage />
      )}
    </>
  );
}
