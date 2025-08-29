import axios from 'axios';

export default async function UpdatePostAPI(postId, formData) {
  try {
    const { data } = await axios.put(
      'https://linked-posts.routemisr.com/posts/' + postId,
      formData,
      {
        headers: {
          token: localStorage.getItem('token'),
        },
      }
    );
    return data;
  } catch (error) {
    return error;
  }
}
