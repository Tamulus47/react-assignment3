import axios from 'axios';

export default async function GetUserData() {
  try {
    const { data } = await axios.get(
      'https://linked-posts.routemisr.com/users/profile-data',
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
