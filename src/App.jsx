import { useState } from 'react';

export default function App() {
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);

  function increaseLike() {
    setLikeCount(likeCount + 1);
  }

  function increaseDislike() {
    setDislikeCount(dislikeCount + 1);
  }

  return (
    <>
      <button onClick={increaseLike}>❤️ {likeCount}</button>
      <button onClick={increaseDislike}>👎 {dislikeCount}</button>
    </>
  );
}
