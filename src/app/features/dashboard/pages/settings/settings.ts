import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  imports: [CommonModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export class Settings {

  // Default tab hum 'profile' rakh rahe hain
  activeTab: string = 'profile'; 

  // Tab change karne ka function
  changeTab(tabName: string): void {
    this.activeTab = tabName;
  }

}
