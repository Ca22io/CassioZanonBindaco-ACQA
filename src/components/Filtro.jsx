function Filtro({ filtroAtivo, aoMudarFiltro }) {

  return (
    <div className="flex justify-between gap-2 mb-6 border-b border-slate-200 pb-4">

      <button onClick={() => aoMudarFiltro('todas')} className={`flex-1 py-1 px-2 rounded-md text-sm ${filtroAtivo === 'todas' ? 'bg-blue-100 text-blue-700 font-semibold' : 'bg-transparent text-slate-500 hover:bg-slate-100 font-medium'}`}>
        Todas
      </button>

      <button onClick={() => aoMudarFiltro('pendentes')} className={`flex-1 py-1 px-2 rounded-md text-sm transition-colors ${filtroAtivo === 'pendentes' ? 'bg-blue-100 text-blue-700 font-semibold' : 'bg-transparent text-slate-500 hover:bg-slate-100 font-medium'}`}>
        Pendentes
      </button>

      <button onClick={() => aoMudarFiltro('concluidas')} className={`flex-1 py-1 px-2 rounded-md text-sm transition-colors ${filtroAtivo === 'concluidas' ? 'bg-blue-100 text-blue-700 font-semibold' : 'bg-transparent text-slate-500 hover:bg-slate-100 font-medium'}`}>
        Concluídas
      </button>

    </div>
  );
}

export default Filtro;