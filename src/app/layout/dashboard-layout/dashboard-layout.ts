import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Dashboard } from '../../modules/dashboard/dashboard/dashboard';
import { Sidebar } from '../sidebar/sidebar';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard-layout',
  imports: [Navbar, RouterOutlet, Sidebar],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css',
})
export class DashboardLayout {}
