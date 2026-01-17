import { RouterModule, Routes } from '@angular/router';

import { CalculatorFormComponent } from './components/calculator-form/calculator-form.component';
import { NgModule } from '@angular/core';

const routes: Routes = [
  {
    path: '',
    component: CalculatorFormComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
