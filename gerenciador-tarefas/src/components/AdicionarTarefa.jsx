import { useState, useContext } from 'react';
import { TarefasContext } from '../context/TarefasContext';

function AdicionarTarefa() {
  
  const [nome, setNome] = useState('');

  // Acessa a função de adicionar tarefa do contexto
  const { adicionarTarefa } = useContext(TarefasContext);

  const salvarTarefa = (e) => {
    // Evita que a página recarregue ao enviar o formulário
    e.preventDefault();

    // Valida se o nome da tarefa não está vazio
    if (nome.trim() === '') return;

    // Adiciona a tarefa usando a função do contexto
    adicionarTarefa(nome);

    setNome('');
  };

  return (
    <div className="flex gap-2 mb-6">
      <form onSubmit={salvarTarefa} className="flex w-full">
        <input
          type="text" 
          placeholder="Adicione uma nova tarefa..." 
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
          Adicionar
        </button>
      </form>
    </div>
  );
}

export default AdicionarTarefa;