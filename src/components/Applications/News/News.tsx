// import { useEffect, useState } from "react";

// import { apiRequest } from "@api/Api";

// import { HandleRequestState } from "@components/shared/HandleRequestState/HandleRequestState";

// import { NewsItem } from "./NewsItem";

// export interface Comment {
//   id: number;
//   name: string;
//   email: string;
//   body: string;
// }

// export const News = () => {
//   const [comments, setComments] = useState<Comment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     const getComments = async () => {
//       try {
//         const response = await apiRequest<never, Comment[]>({
//           url: "comments?_limit=10",
//           method: "GET",
//         });

//         console.log(response.data);

//         setComments(response.data);

//         setComments(response.data);
//       } catch (err) {
//         console.log("ERROR:", err);
//         setError(true);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getComments();
//   }, []);

//   return (
//     <div className="flex flex-col flex-1 max-h-full px-6 overflow-y-auto">
//       <h1 className="w-full mb-4 text-4xl font-bold text-left">News</h1>

//       <HandleRequestState state={loading} placeholder={<p>Loading news...</p>}>
//         <HandleRequestState
//           state={error}
//           placeholder={<p>Failed to load news.</p>}
//         >
//           <div className="flex flex-col gap-4 pb-4">
//             {comments.map((comment) => (
//               <NewsItem
//                 key={comment.id}
//                 name={comment.name}
//                 email={comment.email}
//                 body={comment.body}
//               />
//             ))}
//           </div>
//         </HandleRequestState>
//       </HandleRequestState>
//     </div>
//   );
// };

import { useEffect, useState } from "react";
import { apiRequest } from "@api/Api";
import { HandleRequestState } from "@components/shared/HandleRequestState/HandleRequestState";
import { NewsItem } from "./NewsItem";
export interface Comment {
  id: number;
  name: string;
  email: string;
  body: string;
}
export const News = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const getComments = async () => {
      try {
        const response = await apiRequest<never, Comment[]>({
          url: "comments?_limit=10",
          method: "GET",
        });

        setComments(response.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    getComments();
  }, []);

  return (
    <div className="flex flex-col flex-1 max-h-full px-6 overflow-y-auto">
      <h1 className="w-full mb-4 text-4xl font-bold text-left">News</h1>

      <HandleRequestState state={loading} placeholder={<p>Loading news...</p>}>
        <HandleRequestState
          state={error}
          placeholder={<p>Failed to load news.</p>}
        >
          <div className="flex flex-col gap-4 pb-4">
            {comments.map((comment) => (
              <NewsItem
                key={comment.id}
                name={comment.name}
                email={comment.email}
                body={comment.body}
              />
            ))}
          </div>
        </HandleRequestState>
      </HandleRequestState>
    </div>
  );
};
