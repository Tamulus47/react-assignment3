import { Button, Input } from '@heroui/react';
import UpdatePostAPI from '../../services/UpdatePostAPI';

export default function PostBody({
  post,
  SwitchEditMode,
  EditPostContent,
  setEditPostContent,
  setSwitchEditeMode,
  IsUpdating,
  setIsUpdating,
  GetAllPostsAPI,
}) {
  async function handleUpdate() {
    setIsUpdating(true);
    const res = await UpdatePostAPI(post._id, EditPostContent);

    if (res.message === 'success') {
      await GetAllPostsAPI();
      setSwitchEditeMode(false);
    }

    setIsUpdating(false);
  }

  function cancelEdit() {
    setEditPostContent(post.body);
    setSwitchEditeMode(false);
  }

  return (
    <>
      {SwitchEditMode ? (
        <div className="p-3">
          <Input
            value={EditPostContent}
            onChange={(e) => setEditPostContent(e.target.value)}
            disabled={IsUpdating}
            className="w-full"
            autoFocus
          />
          <div className="flex justify-end gap-2 mt-2">
            <Button
              onPress={cancelEdit}
              color="secondary"
              disabled={IsUpdating}
            >
              Cancel
            </Button>
            <Button
              onPress={handleUpdate}
              isLoading={IsUpdating}
              color="primary"
            >
              Save
            </Button>
          </div>
        </div>
      ) : (
        <>
          {post.body && (
            <p className="max-w-fit overflow-hidden px-3">{post.body}</p>
          )}
          {post.image && (
            <img
              src={post.image}
              className="w-full h-100 object-cover mt-5"
              alt="post"
            />
          )}
        </>
      )}
    </>
  );
}
