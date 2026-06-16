function AdicionarTarefa() {
  return (
    <div className="flex gap-2 mb-6">
      <input 
        type="text" 
        placeholder="Adicione uma nova tarefa..." 
        className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
        Adicionar
      </button>
    </div>
  );
}

export default AdicionarTarefa;