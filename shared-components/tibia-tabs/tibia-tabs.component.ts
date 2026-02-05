import { Component, Input } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface TabItem {
  label: string;
  route: string;
  icon: string;
  exact?: boolean;
}

@Component({
  selector: 'app-tibia-tabs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './tibia-tabs.component.html',
  styleUrls: ['./tibia-tabs.component.scss'],
})
export class TibiaTabsComponent {
  @Input() tabs: TabItem[] = [];
}
