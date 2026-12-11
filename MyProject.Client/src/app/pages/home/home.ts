import { Component } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { Stats } from '../../components/stats/stats';
import { Categories } from '../../components/categories/categories';

@Component({
  selector: 'app-home',
  imports: [Hero, Stats, Categories],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
