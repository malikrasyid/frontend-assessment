import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import FilterPage, {regionLoader} from './pages/FilterPage';

const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader: regionLoader, 
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}