import { Routes, Route } from "react-router-dom"
import toast from "react-hot-toast"
import { useEffect } from "react"
import { lazy, Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import Layout from "./components/Layout"
import HomePage from './pages/HomePage'
import Login from "./features/auth/Login"
import Signup from "./features/auth/Signup"
import VerifyEmail from "./features/auth/VerifyEmail"
import Verify from "./features/auth/Verify"
import { ROLES } from "./config/roles"
import RequireAuth from "./features/auth/RequireAuth"
const UsersList = lazy(() => import("./features/users/UsersList"));
const EditUser = lazy(() => import("./features/users/EditUser"));
const NewUserForm = lazy(() => import("./features/users/NewUserForm"));
const PreFetch = lazy(() => import("./features/auth/preFetch"));
const PersistLogin = lazy(() => import("./features/auth/PersistLogin"));
const Dashboard = lazy(() => import('./pages/Dashboard'))
const BookSingle = lazy(() => import('./pages/BookSingle'))
const CatSingle = lazy(() => import('./pages/CatSingle'))
const NotFound = lazy(() => import('./pages/NotFound'))
const MyAccount = lazy(() => import("./pages/MyAccount"));
const CreateBook = lazy(() => import('./features/book/CreateBook'))
const BookList = lazy(() => import("./features/book/BookList"))
const SearchResults = lazy(() => import("./pages/SearchResults"))
const EditBook = lazy(() => import("./features/book/EditBook"))
const CreateCategory = lazy(() => import('./features/category/CreateCategory'))
const CategoriesList = lazy(() => import("./features/category/CategoriesList"))
const Library = lazy(() => import("./pages/Library"))
const EditCategory = lazy(() => import("./features/category/EditCategory"))
const Management = lazy(() => import("./components/dash/Management"))
const BookPdfViewer = lazy(() => import("./pages/BookPdfViewer"))

const App = () => {
 


  return (
    <ErrorBoundary fallback={<div>Something went wrong!</div>}>
      <Suspense fallback={<div>Loading in appjsx...</div>}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="verify" element={<VerifyEmail />} />
            <Route path="verify/:token" element={<Verify />} />
            <Route path="categories/:slug" element={<CatSingle />} />
            <Route path="library" element={<Library />} />
            <Route path="books/:slug" element={<BookSingle />} />
            <Route path="search" element={<SearchResults />} />
          </Route>
          <Route path="/books/:slug/raed" element={<BookPdfViewer />} />
          
          {/*protected routes */}
          <Route element={<PersistLogin />}>
            <Route element={<RequireAuth allowedRoles={[...Object.values(ROLES)]} />}>
              <Route element={<PreFetch />}>

                <Route path="dash" element={<Layout />} >
                  <Route index element={<Dashboard />} />

                  <Route element={<RequireAuth allowedRoles={[...Object.values(ROLES)]} />}>

                    <Route path="account" element={<MyAccount />} />

                  </Route>

                  <Route element={<RequireAuth allowedRoles={[ROLES.Admin]} />}>
                    <Route path="management" element={<Management />} />
                    <Route path="book">
                      <Route index element={<BookList />} />
                      <Route path="new" element={<CreateBook />} />
                      <Route path=":id" element={<EditBook />} />
                    </Route>
                    <Route path="categories">
                      <Route index element={<CategoriesList />} />
                      <Route path="new" element={<CreateCategory />} />
                      <Route path=":id" element={<EditCategory />} />
                    </Route>
                  </Route>
                  <Route element={<RequireAuth allowedRoles={[ROLES.Admin]} />}>
                    <Route path="users">
                      <Route index element={<UsersList />} />
                      <Route path="new" element={<NewUserForm />} />
                      <Route path=":id" element={<EditUser />} />
                    </Route>
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Route>
                {/* End Dash */}

              </Route>
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

export default App
