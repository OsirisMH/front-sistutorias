import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatAutocompleteModule } from '@angular/material/autocomplete';

import { SharedModule } from 'src/app/shared/shared.module';
import { UsuariosRoutingModule } from './usuarios-routing.module';

import { ListadoPageComponent } from './pages/listado-page/listado-page.component';
import { FormPageComponent } from './pages/form-page/form-page.component';
import { TableSkeletonComponent } from './components/table-skeleton/table-skeleton.component';


@NgModule({
  declarations: [
    ListadoPageComponent,
    FormPageComponent,
    TableSkeletonComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    MatAutocompleteModule,
    UsuariosRoutingModule,
  ],
})
export class UsuariosModule { }
