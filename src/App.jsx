import "./App.css";
import { Routes, Route } from "react-router-dom";
import UsersPage from "./pages/UsersPage.jsx";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<UsersPage />} />
      </Routes>
    </>
  );
}

export default App;
