import { Component, signal } from '@angular/core';
import { RouterOutlet ,RouterModule} from '@angular/router'; 

@Component({
  selector: 'app-root',
  standalone:true, //true
  imports: [RouterOutlet, RouterModule], //Add RouterModule
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
