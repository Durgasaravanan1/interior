// // import React, { useEffect, useState } from 'react'

// // function Posts() {
// //    const [posts,setPosts]=useState([]);
// //    useEffect(()=>{
// //       fetch('http://localhost:3000/posts')
// //       .then((data)=>data.json())
// //       .then(data=>setPosts(data))
// //       .catch(err=>console.log(err))
// //    },[]);
// //   return (
// //     <div>
// //       {posts.length>0 ? (
// //          <div>
// //             {console.log(Posts)}
// //          </div>
// //       ):
// //       (
// //          <div>
// //             Loading Posts
// //          </div>
// //       )}
// //     </div>
// //   )
// // }

// // export default Posts
// import React, { useEffect, useState } from 'react'

// function Posts() {
//    const [posts, setPosts] = useState([]);

//    useEffect(() => {
//       fetch('http://localhost:5000/posts')
//          .then((data) => data.json())
//          .then((data) => setPosts(data))
//          .catch((err) => console.error("Fetch error:", err));
//    }, []);

//    return (
//       <div>
//          {posts.length > 0 ? (
//             <div>
//                {posts.map((post) => (
//                   <div key={post.id} style={{ marginBottom: '20px' }}>
//                      <h3>{post.username}</h3>
//                      <img
//                         src={post.userProfile}
//                         alt={post.username}
//                         style={{ width: '50px', borderRadius: '50%' }}
//                      />
//                      <p>{post.caption}</p>
//                      <video width="320" height="240" controls>
//                         <source src={post.videoUrl} type="video/mp4" />
//                         Your browser does not support the video tag.
//                      </video>
//                      <p>Likes: {post.likes}</p>
//                      <div>
//                         <strong>Comments:</strong>
//                         <ul>
//                            {post.comments.map((comment, index) => (
//                               <li key={index}>
//                                  <strong>{comment.user}:</strong> {comment.text}
//                               </li>
//                            ))}
//                         </ul>
//                      </div>
//                   </div>
//                ))}
//             </div>
//          ) : (
//             <div>Loading Posts...</div>
//          )}
//       </div>
//    )
// }

// export default Posts
import React, { useEffect, useState } from 'react';

function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error("Fetch error:", err));
  }, []);

  return (
    <div>
      {posts.length > 0 ? (
        posts.map((post) => (
          <div key={post.id} style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
            <h3>{post.username}</h3>
            <img
              src={post.userProfile}
              alt={post.username}
              style={{ width: '50px', borderRadius: '50%' }}
            />
            <p>{post.caption}</p>
            <video width="320" height="240" controls>
              <source src={post.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            <p>Likes: {post.likes}</p>
            <div>
              <strong>Comments:</strong>
              <ul>
                {post.comments.map((comment, index) => (
                  <li key={index}>
                    <strong>{comment.user}:</strong> {comment.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))
      ) : (
        <div>Loading Posts...</div>
      )}
    </div>
  );
}

export default Posts;

