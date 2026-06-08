import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  salesChartData: ChartConfiguration<'line'>['data'] = {
    labels:['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'],
    datasets: [
      {
        label: 'Ventas',
        data: [120, 150, 180, 200, 170, 220, 250],
        fill: true
      }
    ]
  };

  purchaseChartData: ChartConfiguration<'bar'>['data'] = {
    labels:['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'],
    datasets: [
      {
        label: 'Compras',
        data: [500,800,1200,900,1500,1000,2000]
      }
    ]
  };

 
  chartOptions: ChartOptions = {
  responsive: true,
  maintainAspectRatio: false
};

  salesChartType: ChartType = 'line';
  purchaseChartType: ChartType = 'bar';
}
