import { createContext, useState, useEffect } from 'react';

export const TarefasContext = createContext();

export function TarefasProvider({ children }) {
  const [tarefas, setTarefas] = useState([]);
  
  // URL base da sua API Node.js
  const API_URL = 'http://localhost:3001/tasks';

  // 1. REQUISITO: Buscar as tarefas do servidor ao carregar a aplicação (GET)
  useEffect(() => {
    const carregarTarefas = async () => {
      try {
        const resposta = await fetch(API_URL);
        if (!resposta.ok) throw new Error('Erro na requisição');
        
        const dados = await resposta.json();
        setTarefas(dados); // Armazena a lista vinda da API no estado global
      } catch (erro) {
        console.error("Não foi possível carregar as tarefas da API:", erro);
      }
    };

    carregarTarefas();
  }, []);

  // 2. REQUISITO: Enviar uma nova tarefa para a API (POST)
  const adicionarTarefa = async (nome) => {
    try {
      const payload = { task: nome };

      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (resposta.ok) {
        const novaTarefaCriada = await resposta.json();
        
        // Atualização imutável: adiciona o item retornado pela API na lista local
        setTarefas([...tarefas, novaTarefaCriada]);
      }
    } catch (erro) {
      console.error("Erro ao salvar a tarefa na API:", erro);
    }
  };

  // 3. REQUISITO: Atualizar o status da tarefa na API (PATCH)
  const alternarStatus = async (id) => {
    
    const tarefaAlvo = tarefas.find(t => t.id === id);
    if (!tarefaAlvo) return;

    const novoStatus = !tarefaAlvo.done;

    try {
      const resposta = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ concluida: novoStatus })
      });

      if (resposta.ok) {
        // Se a API alterou com sucesso, atualizamos o nosso estado do React de forma imutável
        const tarefasAtualizadas = tarefas.map(tarefa => {
          if (tarefa.id === id) {
            return { ...tarefa, done: novoStatus };
          }
          return tarefa;
        });
        setTarefas(tarefasAtualizadas);
      }
    } catch (erro) {
      console.error("Erro ao atualizar o status na API:", erro);
    }
  };

  return (
    <TarefasContext.Provider value={{ tarefas, adicionarTarefa, alternarStatus }}>
      {children}
    </TarefasContext.Provider>
  );
}