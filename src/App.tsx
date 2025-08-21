import { Routes, Route } from "react-router";

import { HomePage } from "@pages/home";
import { Layout } from "@layouts/layout";
import { DirectoryPage } from "@pages/task";

export default function App() {
  
  return (
    <>
      <Routes>
          <Route path="/" element={< Layout/>}>
            <Route index element={<HomePage />}/>
            <Route path="/task" element={<DirectoryPage />}/>
          </Route>
      </Routes>
    </>
  )
}