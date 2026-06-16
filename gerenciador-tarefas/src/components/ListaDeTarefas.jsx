import Tarefa from './Tarefa';

function ListaDeTarefas(props) {
  
  if (props.tarefas === undefined || props.tarefas.length === 0) {
    return (
      <p className="text-center text-slate-500 mt-6">
        Nenhuma tarefa por aqui. Adicione uma nova tarefa!
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {props.tarefas.map(tarefa => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaDeTarefas;