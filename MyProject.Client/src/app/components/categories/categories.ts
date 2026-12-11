import { Component } from '@angular/core';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {
  categories = [
    { name: 'Journey to Islam', icon: '🕌' },
    { name: 'Repentance & Tawbah', icon: '🤲' },
    { name: 'Finding Peace', icon: '🌿' },
    { name: 'Quran & Guidance', icon: '📖' },
    { name: 'Family & Faith', icon: '👨‍👩‍👧' },
    { name: 'Overcoming Challenges', icon: '⛰️' },
  ];
}