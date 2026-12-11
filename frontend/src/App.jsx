import { Route, Routes } from 'react-router-dom'
import Navigation from './components/Navigation.jsx'
import Account from './pages/Account.jsx'
import Login from './pages/Login.jsx'
import MyItems from './pages/MyItems.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import Shop from './pages/Shop.jsx'
import Signup from './pages/Signup.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <header>
        <h1>WebShop</h1>
        <Navigation />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
          <Route path="/myitems" element={<MyItems />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
