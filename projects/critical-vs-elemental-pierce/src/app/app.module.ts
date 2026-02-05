import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { CalculatorFormComponent } from './components/calculator-form/calculator-form.component';
import { CommonModule } from '@angular/common';
import { CriticalBuildSectionComponent } from './components/critical-build-section/critical-build-section.component';
import { EquipmentSectionComponent } from './components/equipment-section/equipment-section.component';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MonsterSelectionComponent } from './components/monster-selection/monster-selection.component';
import { NgModule } from '@angular/core';
import { PierceBuildSectionComponent } from './components/pierce-build-section/pierce-build-section.component';
import { ResultsDisplayComponent } from './components/results-display/results-display.component';

@NgModule({
  declarations: [
    AppComponent,
    CalculatorFormComponent,
    MonsterSelectionComponent,
    EquipmentSectionComponent,
    CriticalBuildSectionComponent,
    PierceBuildSectionComponent,
    ResultsDisplayComponent,
  ],
  imports: [
    CommonModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    MatIconModule,
  ],
  providers: [],
})
export class AppModule {}
