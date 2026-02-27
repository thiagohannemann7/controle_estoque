import { EstoqueProvider } from "./context/EstoqueContext";
import  FormProduto  from "./components/formProduto";
import  TabelaProdutos  from "./components/tabelaProdutos";

export default function App(){
  return(
    <EstoqueProvider>
      <h1>Controle de Estoque</h1>
      <FormProduto/>
      <TabelaProdutos/>
    </EstoqueProvider>
  )
}