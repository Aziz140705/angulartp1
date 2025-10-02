import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title = 'Home Component';

url = 'https://angular.io/assets/images/logos/angular/angular.png';
changerLogo = () => {
  if (this.url === 'https://angular.io/assets/images/logos/angular/angular.png') {
    this.url = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6pXQTat5xa_jxh8xM2p-AKDEXFPYgRqOI2Q&s';
  } else {
    this.url = 'https://angular.io/assets/images/logos/angular/angular.png';
  }
}
}
