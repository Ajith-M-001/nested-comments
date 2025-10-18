import { Post } from "./components/Post";
import PostLists from "./components/PostLists";
import { Route, Routes } from "react-router";
import { PostProvider } from "./contexts/PostProvider";

const App = () => {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<PostLists />} />
        <Route
          path="/posts/:postId"
          element={
            <PostProvider>
              <Post />
            </PostProvider>
          }
        />
      </Routes>
    </div>
  );
};

export default App;
