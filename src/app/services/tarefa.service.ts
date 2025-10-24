import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa.interface';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {
  private tarefas: Tarefa[] = [];
  private proximoId = 1;

  listar(): Tarefa[] {
    return this.tarefas;
  }

  adicionar(tarefa: Omit<Tarefa, 'id' | 'concluida'>): void {
    const novaTarefa: Tarefa = {
      id: this.proximoId++,
      ...tarefa,
      concluida: false
    };
    this.tarefas.push(novaTarefa);
  }

  remover(id: number): void {
    const index = this.tarefas.findIndex(t => t.id === id);
    if (index !== -1) {
      this.tarefas.splice(index, 1);
    }
  }

  marcarConcluida(id: number): void {
    const tarefa = this.tarefas.find(t => t.id === id);
    if (tarefa) {
      tarefa.concluida = true;
    }
  }

  obterContadores() {
    const total = this.tarefas.length;
    const concluidas = this.tarefas.filter(t => t.concluida).length;
    const pendentes = total - concluidas;
    return { total, concluidas, pendentes };
  }
}
