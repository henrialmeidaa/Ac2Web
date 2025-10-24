import { Routes } from '@angular/router';
import { CadastrarTarefa } from './components/cadastrar-tarefa/cadastrar-tarefa';
import { ListaTarefas } from './components/lista-tarefas/lista-tarefas';

export const routes: Routes = [
  { path: '', component: CadastrarTarefa },
  { path: 'lista', component: ListaTarefas }
];
