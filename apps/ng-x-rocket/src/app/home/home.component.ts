import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { finalize } from 'rxjs/operators';

import { QuoteService } from './quote.service';
import { TranslateDirective } from '@ngx-translate/core';
import { LoaderComponent } from '../@shared/loader/loader.component';
import { WeatherStore } from 'weather/state';
import { WeatherUiComponent } from 'weather/ui';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  imports: [TranslateDirective, LoaderComponent, WeatherUiComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  quote: string | undefined;
  isLoading = false;

  private readonly store = inject(WeatherStore);

  constructor(
    private quoteService: QuoteService,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.isLoading = true;
    this.quoteService
      .getRandomQuote({ category: 'dev' })
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cd.markForCheck();
        }),
      )
      .subscribe((quote: string) => {
        this.quote = quote;
      });
  }
}
