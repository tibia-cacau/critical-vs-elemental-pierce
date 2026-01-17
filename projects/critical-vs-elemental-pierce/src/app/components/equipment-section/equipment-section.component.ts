import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-equipment-section',
  templateUrl: './equipment-section.component.html',
  styleUrls: ['./equipment-section.component.scss'],
})
export class EquipmentSectionComponent {
  @Input() legsTier: number = 0;
  @Input() bootsTier: number = 0;
  @Input() hitsPerHour: number = 3600;

  @Output() legsTierChange = new EventEmitter<number>();
  @Output() bootsTierChange = new EventEmitter<number>();
  @Output() hitsPerHourChange = new EventEmitter<number>();

  onLegsTierChange(value: number): void {
    this.legsTier = value;
    this.legsTierChange.emit(value);
  }

  onBootsTierChange(value: number): void {
    this.bootsTier = value;
    this.bootsTierChange.emit(value);
  }

  onHitsPerHourChange(value: number): void {
    this.hitsPerHour = value;
    this.hitsPerHourChange.emit(value);
  }
}
