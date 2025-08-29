import { useRef } from 'react';
import { Button, Textarea } from '@heroui/react';
import UpdatePostAPI from '../../services/UpdatePostAPI';

export default function PostEdit({
  post,
  EditText,
  setEditText,
  EditImage,
  setEditImage,
  PreviewImageURL,
  setPreviewImageURL,
  setSwitchEditMode,
  GetAllPostsAPI,
  EditLoading,
  setEditLoading,
}) {
  const ImgInputRef = useRef(null);

  return (
    <div className="my-5">
      <Textarea
        value={EditText}
        onChange={(e) => setEditText(e.target.value)}
        placeholder="Edit your post..."
        className="mb-4"
      />

      {PreviewImageURL && (
        <div className="relative mb-4">
          <img
            src={PreviewImageURL}
            alt="Preview"
            className="w-full h-64 object-cover"
          />
          <button
            className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full"
            onClick={() => {
              setPreviewImageURL(null);
              setEditImage(null);
              ImgInputRef.current.value = null;
            }}
          >
            ✕
          </button>
        </div>
      )}

      <input
        ref={ImgInputRef}
        type="file"
        className="mb-4"
        onChange={(e) => {
          setEditImage(e.target.files[0]);
          setPreviewImageURL(URL.createObjectURL(e.target.files[0]));
        }}
      />

      <div className="flex gap-3">
        <Button
          color="default"
          onPress={() => {
            setSwitchEditMode(false);
            setEditText(post.body);
            setEditImage(null);
            setPreviewImageURL(post.image || null);
          }}
          disabled={EditLoading}
        >
          Cancel
        </Button>
        <Button
          color="primary"
          isLoading={EditLoading}
          onPress={async () => {
            setEditLoading(true);
            const formData = new FormData();
            if (EditText && EditText.trim()) {
              formData.append('body', EditText.trim());
            }
            if (EditImage) formData.append('image', EditImage);

            const res = await UpdatePostAPI(post._id, formData);
            if (res.message === 'success') {
              await GetAllPostsAPI();
              setSwitchEditMode(false);
            }
            setEditLoading(false);
          }}
        >
          Save
        </Button>
      </div>
    </div>
  );
}
