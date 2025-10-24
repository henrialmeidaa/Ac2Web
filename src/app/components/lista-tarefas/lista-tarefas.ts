import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa } from '../../models/tarefa.interface';

@Component({
  selector: 'app-lista-tarefas',
  imports: [CommonModule, RouterLink],
  templateUrl: './lista-tarefas.html',
  styleUrl: './lista-tarefas.css'
})
export class ListaTarefas {
  tarefas: Tarefa[] = [];
  contadores = { total: 0, concluidas: 0, pendentes: 0 };

  constructor(private tarefaService: TarefaService) {}

  ngOnInit(): void {
    this.atualizarLista();
  }

  atualizarLista(): void {
    this.tarefas = this.tarefaService.listar();
    this.contadores = this.tarefaService.obterContadores();
  }

  remover(id: number): void {
    this.tarefaService.remover(id);
    this.atualizarLista();
  }

  concluir(id: number): void {
    this.tarefaService.marcarConcluida(id);
    this.atualizarLista();
  }
}
