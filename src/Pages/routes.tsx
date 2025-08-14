import { Routes, Route } from 'react-router-dom'

import Home from '../Pages/Home/index'
import Categories from '../Pages/Categories'

const Rotas = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/categorias" element={<Categories />} />
  </Routes>
)

export default Rotas
