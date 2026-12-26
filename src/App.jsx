import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Biography from './pages/Biography';

const router = createBrowserRouter([
    { path: '/', element: <Biography /> }
  ]
);


function App() {
  return <RouterProvider router={router} />;
}

export default App;
