import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";


import Home from "./pages/Home";
import SingleBlog from "./pages/SingleBlog";
import CategoryBlogs from "./pages/CategoryBlogs";
import TagBlogs from "./pages/TagBlogs";
import StaticPage from "./pages/StaticPage";

import Login from "./admin/Login";
import Dashboard from "./admin/Dashboard";
import BlogCreate from "./admin/BlogCreate";
import BlogEdit from "./admin/BlogEdit";
import Category from "./admin/Category";
import Tag from "./admin/Tag";
import PublicLayout from "./layout/PublicLayout";
import AdminLayout from "./layout/AdminLayout";
import CreateUser from "./user/CreateUser";
import UserList from "./user/UserList";
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from "react-toastify";
import ProtectedAdminRoute from "./component/ProtectedAdminRoutes";
import BlogListAdmin from "./admin/BlogListAdmin";
import PublishedBlog from "./pages/PublishedBlog";


export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      // transition={Bounce}
      />
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:slug" element={<SingleBlog />} />
          <Route path="/blog/publishedblog" element={<PublishedBlog />} />
          <Route path="/category/:slug" element={<CategoryBlogs />} />
          {/* <Route path="/tag/:slug" element={<TagBlogs />} /> */}
          <Route path="/:slug" element={<StaticPage />} />
        </Route>

        <Route element={<AdminLayout />}>

          {/* PROTECT ALL ADMIN ROUTES */}
          <Route element={<ProtectedAdminRoute />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/blog/create" element={<BlogCreate />} />
            <Route path="/admin/blog/list" element={<BlogListAdmin />} />
            <Route path="/admin/user/create" element={<CreateUser />} />
            <Route path="/admin/user/edit/:id" element={<CreateUser />} />
            <Route path="/admin/user/list" element={<UserList />} />
            <Route path="/admin/blog/create/:id" element={<BlogCreate />} />
            <Route path="/admin/category" element={<Category />} />
            <Route path="/admin/tag" element={<Tag />} />
          </Route>

        </Route>
        <Route path="/admin/login" element={<Login />} />

      </Routes>
    </BrowserRouter>
  );
}
