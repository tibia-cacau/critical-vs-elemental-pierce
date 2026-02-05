import { RouterModule, Routes } from '@angular/router';

import { NgModule } from '@angular/core';

const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: '/home',
	},
	{
		path: 'home',
		loadChildren: () =>
			import('../../../../projects/landing/src/app/app.module').then(
				(m) => m.AppModule,
			),
	},
	{
		path: 'alfa-vs-omega-strike',
		loadChildren: () =>
			import('../../../../projects/alfa-vs-omega-strike/src/app/app.module').then(
				(m) => m.AppModule,
			),
	},
	{
		path: 'weekly-tasks',
		loadChildren: () =>
			import('../../../../projects/weekly-tasks/src/app/app.module').then(
				(m) => m.AppModule,
			),
	},
	{
		path: 'calculators',
		loadChildren: () =>
			import('../../../../projects/calculators/src/app/app.module').then(
				(m) => m.AppModule,
			),
	},
	{
		path: 'loot-split',
		loadChildren: () =>
			import('../../../../projects/loot-split/src/app/app.module').then(
				(m) => m.AppModule,
			),
	},
	{
		path: 'critical-vs-elemental-pierce',
		loadChildren: () =>
			import('../../../../projects/critical-vs-elemental-pierce/src/app/app.module').then(
				(m) => m.AppModule,
			),
	},
	{
		path: 'about',
		loadChildren: () =>
			import('./components/about/about.module').then(
				(m) => m.AboutModule,
			),
	},
	{
		path: 'contact',
		loadChildren: () =>
			import('./components/contact/contact.module').then(
				(m) => m.ContactModule,
			),
	},
	{
		path: '**',
		redirectTo: '/home',
	},
];

@NgModule({
	imports: [RouterModule.forRoot(routes)],
	exports: [RouterModule],
})
export class AppRoutingModule {}
