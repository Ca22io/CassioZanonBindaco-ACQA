import AdicionarTarefa from './components/AdicionarTarefa';
import Filtro from './components/Filtro';
import ListaDeTarefas from './components/ListaDeTarefas';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex py-10 justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md h-fit">
        <h1 className="text-2xl font-bold text-center text-slate-800 mb-6">
          Gerenciador de Tarefas
        </h1>
        
        <AdicionarTarefa />
        <Filtro />
        <ListaDeTarefas />
      </div>
    </div>
  );
}

export default App;