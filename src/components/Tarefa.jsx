import { useContext } from 'react';
import { TarefasContext } from '../context/TarefasContext.jsx';

function Tarefa({ tarefa }) {

  const { alternarStatus } = useContext(TarefasContext);

  return (
    <li className={`flex items-center gap-3 p-3 rounded-lg border ${tarefa.concluida ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-200 shadow-sm'}`}>
      <input onChange={() => alternarStatus(tarefa.id)}
        type="checkbox" 
        checked={tarefa.concluida}
        readOnly
        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
      />
      <span className={`flex-1 ${tarefa.concluida ? 'line-through text-slate-400' : 'text-slate-700 font-medium'}`}>
        {tarefa.texto}
      </span>
    </li>
  );
}

export default Tarefa;