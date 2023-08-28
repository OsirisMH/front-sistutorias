import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output, TemplateRef, ViewChild, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SafeHtml } from '@angular/platform-browser';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { debounceTime } from 'rxjs';

import { LoadingService } from 'src/app/private/services/loading.service';
import { ROUTE_ANIMATIONS_ELEMENTS } from 'src/app/private/configurations/pagesAnimations';

import { FindAndCountAll } from '../../interfaces/sequelize.interface';

export interface TableHeader<T = any> {
	key?: string;
	label: string;
  template?: TemplateRef<T>;
  transform?: (value?: any) => SafeHtml;
  dataPipe?: (value?: any) => any;
}

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.scss'],
})
export class ListadoComponent implements OnInit {
  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;

  @Input() title: string = 'Listado de usuarios';
  @Input() tableDescription: string = 'Aquí puedes visualizar, agregar, editar y eliminar usuarios del sistema.';
  @Input() data: FindAndCountAll<any> = { count: 0, rows: [] };
  @Input() columns: TableHeader[] = [];
  @Input() idKey: string = 'id';
  @Input() inputPlaceholder: string = 'Buscar...';

  @Output() handleAdd: EventEmitter<void> = new EventEmitter();
  @Output() handleUpdate: EventEmitter<string> = new EventEmitter();
  @Output() handleDelete: EventEmitter<string> = new EventEmitter();
  @Output() handleSearch: EventEmitter<string> = new EventEmitter();
  @Output() onPageChange: EventEmitter<PageEvent> = new EventEmitter();

  private loadingService = inject(LoadingService);
  public routeAnimationsElements = ROUTE_ANIMATIONS_ELEMENTS;

  public txtBusqueda = new FormControl<string>('');

  get loading(): boolean {
    return this.loadingService.loading;
  }

  ngOnInit(): void { }

  elementValue(key: string = '', element: any): any {
    if (!key) return element;
    if (key.includes('.')) {
      const [firstKey, ...restKeys] = key.split('.');
      return this.elementValue(restKeys.join('.'), element[firstKey]);
    }
    return element[key];
  }

  add(): void {
    this.handleAdd.emit();
  }

  edit(id: string): void {
    this.handleUpdate.emit(id);
  }

  delete(id: string): void {
    this.handleDelete.emit(id);
  }

  pageChange(event: PageEvent): void {
    this.onPageChange.emit(event);
  }

  search(): void {
    this.handleSearch.emit(this.txtBusqueda.value || '');
  }
}
