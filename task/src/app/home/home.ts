import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  storeName: string = "ElectroShop";
  welcomeMessage: string = "Welcome to ElectroShop!";
  description: string = "Your destination for the latest electronics, laptops, smartphones, and accessories.";
  specialOffer: string = "Get up to 30% off selected electronics!";

}
