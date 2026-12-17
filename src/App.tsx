import { BrowserRouter, Route, Routes } from "react-router";
import PageCompenents from "./pages/pages-compenents";
import LayoutMain from "./pages/layout-main";
import PageHome from "./pages/page-home";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<LayoutMain />}>
          <Route index element={<PageHome />} />
          <Route path="/components" element={<PageCompenents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
