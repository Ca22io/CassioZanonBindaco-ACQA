import Tarefa from './Tarefa';

function ListaDeTarefas() {
  // Dados falsos apenas para testar o visual
  const tarefasMock = [
    { id: 1, texto: "Estudar React", concluida: false },
    { id: 2, texto: "Configurar o Tailwind CSS", concluida: true }
  ];

  return (
    <ul className="space-y-3">
      {tarefasMock.map(tarefa => (
        <Tarefa key={tarefa.id} tarefa={tarefa} />
      ))}
    </ul>
  );
}

export default ListaDeTarefas;