import { Routes, Route } from 'react-router-dom'

import Home from './components/Home'
import RestaurantDetails from './components/RestaurantDetails'
import Login from './components/Login'
import Dining from './components/Dining'
import Orders from './components/Orders'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />

      <Route
        path='/restaurant/:id'
        element={<RestaurantDetails />}
      />

      <Route path='/login' element={<Login />} />

      <Route path='/dining' element={<Dining />} />

      <Route path='/orders' element={<Orders />} />
    </Routes>
  )
}

export default App