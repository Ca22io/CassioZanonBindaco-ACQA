function Filtro() {
  return (
    <div className="flex justify-between gap-2 mb-6 border-b border-slate-200 pb-4">
      <button className="flex-1 py-1 px-2 rounded-md bg-blue-100 text-blue-700 font-semibold text-sm">
        Todas
      </button>
      <button className="flex-1 py-1 px-2 rounded-md bg-transparent text-slate-500 hover:bg-slate-100 font-medium text-sm transition-colors">
        Pendentes
      </button>
      <button className="flex-1 py-1 px-2 rounded-md bg-transparent text-slate-500 hover:bg-slate-100 font-medium text-sm transition-colors">
        Concluídas
      </button>
    </div>
  );
}

export default Filtro;