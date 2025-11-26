import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/footer/Footer'
import Navbar from './components/navbar/Navbar'
import ListaCategorias from './components/categorias/listacategorias/ListaCategorias'
import Home from './pages/home/Home'
import FormCategoria from './components/categorias/formcategoria/FormCategoria'
import DeletarCategoria from './components/categorias/deletarcategoria/DeletarCategoria'
import ListaProduto from './components/produto/listaproduto/ListaProduto'
import FormProduto from './components/produto/formproduto/FormProduto'
import DeletarProduto from './components/produto/deletarproduto/DeletarProduto'


function App() {
	return (
		<>
			<BrowserRouter>
				<Navbar />
				<div className="min-h-[80vh]">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/home"	element={<Home />}></Route>
						<Route path="/categorias" element={<ListaCategorias />} />
						<Route path="/cadastrarCategoria" element={<FormCategoria />} />
						<Route path="/editarCategoria/:id" element={<FormCategoria />} />
						<Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
						<Route path="/produto/" element={<ListaProduto />} />
						<Route path="/cadastrarproduto" element={<FormProduto />} />
						<Route path="/editarproduto/:id" element={<FormProduto />} />
						<Route path="/deletarproduto/:id" element={<DeletarProduto />} />




					</Routes>
				</div>
				<Footer />
			</BrowserRouter>
		</>
	)
}

export default App