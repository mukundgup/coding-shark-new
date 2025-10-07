
import { BrowserRouter, Routes,Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BlogPage from "./pages/BlogPage";


function App() {


  return (
<BrowserRouter>
<Routes>
<Route path="/" element={<LandingPage />} />
  <Route path="/blog" element={<BlogPage />} />

</Routes>
</BrowserRouter>
  );
}

export default App;