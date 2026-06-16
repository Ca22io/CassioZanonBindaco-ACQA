import { createContext, useState, useEffect } from 'react';

// 1. Criação do Contexto
export const TarefasContext = createContext();

// 2. Criação do Provider
export function TarefasProvider({ children }) {
  
  // Inicializa o estado. A função tenta buscar do localStorage primeiro.
  // Se não tiver nada, inicia com um array vazio [].
  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = localStorage.getItem('minhas-tarefas');
    return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
  });

  // Toda vez que a variável "tarefas" sofrer qualquer alteração, o useEffect
  // dispara e salva a lista atualizada no localStorage.
  useEffect(() => {
    localStorage.setItem('minhas-tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  // Função para adicionar uma nova tarefa (Requisito 1)
  const adicionarTarefa = (texto) => {
    const novaTarefa = {
      id: Date.now(), // Gera um ID único baseado na data
      texto: texto,
      concluida: false
    };
    // Atualiza de forma IMUTÁVEL
    setTarefas([...tarefas, novaTarefa]); 
  };

  // Função para marcar/desmarcar como concluída (Requisito 2)
  const alternarStatus = (id) => {
    const tarefasAtualizadas = tarefas.map(tarefa => {
      if (tarefa.id === id) {
        return { ...tarefa, concluida: !tarefa.concluida }; // Imutabilidade aqui também
      }
      return tarefa;
    });
    setTarefas(tarefasAtualizadas);
  };

  // O Provider "distribui" o estado e as funções para quem precisar acessar
  return (
    <TarefasContext.Provider value={{ tarefas, adicionarTarefa, alternarStatus }}>
      {children}
    </TarefasContext.Provider>
  );
}