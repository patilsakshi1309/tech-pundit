import { BrowserRouter, Routes, Route } from "react-router-dom";
import ExpertList from "./pages/ExpertList";
import ExpertProfile from "./pages/ExpertProfile";
import VideoSession from "./pages/VideoSession";
import Login from "./pages/Login";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ExpertList />} />
        <Route path="/expert/:id" element={<ExpertProfile />} />
        <Route path="/session/:id" element={<VideoSession />}></Route>
        <Route path="/login" element={<Login />} />
        


      </Routes>
    </BrowserRouter>
  );
}

export default App;

