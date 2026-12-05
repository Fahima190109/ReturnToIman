import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './core/services/api.service';
import { environment } from '../environments/environment';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly api = inject(ApiService);

  protected readonly apiUrl = environment.apiUrl;
  protected readonly status = signal<'loading' | 'ok' | 'error'>('loading');
  protected readonly message = signal('API-র সাথে কানেক্ট হচ্ছে...');

  ngOnInit(): void {
    this.api.ping().subscribe({
      next: (res) => {
        this.status.set('ok');
        this.message.set(res.message);
      },
      error: () => {
        this.status.set('error');
        this.message.set('API-র সাথে কানেক্ট করা যায়নি। WebApi চালু আছে কিনা দেখুন।');
      },
    });
  }
}
