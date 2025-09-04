import { AgCharts, AgChartsModule } from 'ag-charts-angular';
import { AgChartOptions } from 'ag-charts-community';
import { Component } from '@angular/core';
import { getData } from './data';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AgCharts, AgChartsModule],
  template: `<div style="width: 600px; height: 400px;" class="hello">
    <ag-charts [options]="options"></ag-charts>
  </div> `,
})
export class AppComponent {
  public options: AgChartOptions;

  constructor() {
    this.options = {
      data: getData(),
      title: {
        text: 'Profilio Composition',
      },
      legend: {
            item: {
              maxWidth: 130,
              paddingX: 32,
              paddingY: 8,
              marker: {
                padding: 8,
              },
            },
          },

      series: [
        {
          type: 'pie',
          radiusMax: 0.9,
          angleKey: 'amount',
          legendItemKey: 'assets',
          

          calloutLabelKey: 'asset',
          sectorLabelKey: 'amount',
          sectorLabel: {
            color: 'white',
            fontWeight: 'bold',
            formatter: ({ value }) => `$${(value / 1000).toFixed(0)}K`,
          },
        },
      ],
    };
  }
}
