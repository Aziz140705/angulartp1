import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo {
  todos = [
    { id : 1, task: 'presenter les composants Angular' , state : "done" },
    { id : 2, task: 'presenter les types de binding', state : "pending" },
    { id : 3, task: 'Blocks itteratifs et conditionnels', state : "pending" },
  ]
  task = '';
  taska='';
  taskm='';
  addTodo =() => {
    if(this.task.trim().length === 0) return;
    const newTodo = {
      id: this.todos.length + 1,
      task: this.task,
      state: 'pending'
    };
    this.todos.push(newTodo);
    this.task = '';
  }
  supTodo =(id : number) => {
    this.todos=this.todos.filter((todo)=>todo.id!=id);
  }
  
  modifTodo=(id : number)=> {
   const task = this.todos.find((todo)=>todo.id==id);
   if (task){
    this.taskm=task.task;
    this.taska=task.task;
   }
   
   }
   modifTodo1=()=>{
    const task = this.todos.find((todo)=>todo.task== this.taska);
    if (task) {
      this.todos.map((todo)=>{
        if (task.id== todo.id) {
          todo.task=this.taskm;
          
        }
      })
      
    }
   }
    

  }
