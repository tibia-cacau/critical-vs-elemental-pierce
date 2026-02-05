import { AboutComponent } from './about.component';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { TibiaSectionComponent } from '../../../../../../shared-components/tibia-section/tibia-section.component';

@NgModule({
	declarations: [AboutComponent],
	imports: [
		CommonModule,
		MatCardModule,
		MatIconModule,
		TibiaSectionComponent,
		RouterModule.forChild([{ path: '', component: AboutComponent }]),
	],
})
export class AboutModule {}
