import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa.service';

@Component({
  selector: 'app-cadastrar-tarefa',
  imports: [FormsModule, RouterLink],
  templateUrl: './cadastrar-tarefa.html',
  styleUrl: './cadastrar-tarefa.css'
})
export class CadastrarTarefa {
  titulo = '';
  descricao = '';
  prazo = '';

  constructor(private tarefaService: TarefaService) {}

  cadastrar(): void {
    if (this.titulo.trim()) {
      this.tarefaService.adicionar({
        titulo: this.titulo,
        descricao: this.descricao,
        prazo: this.prazo
      });
      this.titulo = '';
      this.descricao = '';
      this.prazo = '';
    }
  }
}
