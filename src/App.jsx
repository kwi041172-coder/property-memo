import { Routes, Route } from 'react-router'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ItemListPage from './pages/ItemListPage.jsx'
import ItemNewPage from './pages/ItemNewPage.jsx'
import ItemDetailPage from './pages/ItemDetailPage.jsx'
import ItemEditPage from './pages/ItemEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ComponentPreviewPage from './pages/ComponentPreviewPage.jsx'
import DbTestPage from './pages/DbTestPage.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/items" element={<ItemListPage />} />
        <Route path="/items/new" element={<ItemNewPage />} />
        <Route path="/items/:id" element={<ItemDetailPage />} />
        <Route path="/items/:id/edit" element={<ItemEditPage />} />
        <Route path="/preview" element={<ComponentPreviewPage />} />
        <Route path="/db-test" element={<DbTestPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App