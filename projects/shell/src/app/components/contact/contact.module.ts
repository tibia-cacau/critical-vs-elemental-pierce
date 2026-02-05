import { CommonModule } from '@angular/common';
import { ContactComponent } from './contact.component';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
	declarations: [ContactComponent],
	imports: [
		CommonModule,
		MatCardModule,
		MatIconModule,
		RouterModule.forChild([{ path: '', component: ContactComponent }]),
	],
})
export class ContactModule {}
