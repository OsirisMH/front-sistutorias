import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';

import { LogoComponent } from './logo/logo.component';
import { ListadoComponent } from './components/listado/listado.component';
import { AvatarComponent } from './components/avatar/avatar.component';
import { EstatusComponent } from './components/estatus/estatus.component';
import { DetailCellComponent } from './components/detail-cell/detail-cell.component';
import { FormImageComponent } from './components/form-image/form-image.component';

@NgModule({
  declarations: [
    AvatarComponent,
    DetailCellComponent,
    EstatusComponent,
    LogoComponent,
    ListadoComponent,
    FormImageComponent,
  ],
  imports: [
    CommonModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatProgressBarModule,
    MatTableModule,
    ReactiveFormsModule,
  ],
  exports: [
    AvatarComponent,
    DetailCellComponent,
    EstatusComponent,
    LogoComponent,
    ListadoComponent,
    MatButtonModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    MatSortModule,
    MatTableModule,
    ReactiveFormsModule,
    MatChipsModule,
    FormImageComponent,
  ],
  providers: [],
})
export class SharedModule { }
