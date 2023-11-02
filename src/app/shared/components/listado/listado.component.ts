import { Component, EventEmitter, Injectable, Input, OnInit, Output, TemplateRef, ViewChild, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SafeHtml } from '@angular/platform-browser';
import { MatPaginator, MatPaginatorIntl, PageEvent } from '@angular/material/paginator';
import { Subject } from 'rxjs';

import { LoadingService } from 'src/app/private/services/loading.service';
import { ROUTE_ANIMATIONS_ELEMENTS } from 'src/app/private/configurations/pagesAnimations';

import { FindAndCountAll } from '../../interfaces/sequelize.interface';
import { DialogConfirmarService } from '../../services/dialog-confirmar.service';

export interface TableHeader<T = any> {
	key?: string;
	label: string;
  template?: TemplateRef<T>;
  transform?: (value?: any) => SafeHtml;
  dataPipe?: (value?: any) => any;
}

@Injectable()
export class MyCustomPaginatorIntl implements MatPaginatorIntl {
  public changes = new Subject<void>();

  public firstPageLabel = 'Primera página';
  public itemsPerPageLabel = 'Elementos por página';
  public lastPageLabel = 'Última página';
  public nextPageLabel = 'Página siguiente';
  public previousPageLabel = 'Página anterior';

  getRangeLabel(page: number, pageSize: number, length: number): string {
    if (length === 0) {
      return 'Página 1 de 1'
    }
    const amountPages = Math.ceil(length / pageSize);
    return `Página ${page + 1} de ${amountPages}`;
  }
}

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.scss'],
  providers: [{provide: MatPaginatorIntl, useClass: MyCustomPaginatorIntl}],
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
  @Output() handleUpdate: EventEmitter<number> = new EventEmitter();
  @Output() handleDelete: EventEmitter<number | number[]> = new EventEmitter();
  @Output() handleSearch: EventEmitter<string> = new EventEmitter();
  @Output() onPageChange: EventEmitter<PageEvent> = new EventEmitter();


  private loadingService = inject(LoadingService);
  private dialogConfirmarService = inject(DialogConfirmarService);
  public routeAnimationsElements = ROUTE_ANIMATIONS_ELEMENTS;

  public txtBusqueda = new FormControl<string>('');
  public selectedElements: Array<number> = [];

  get loading(): boolean {
    return this.loadingService.loading;
  }

  get allElementsSelected(): boolean {
    return this.selectedElements.length === this.data.rows.length;
  }

  get someElementSelected(): boolean {
    return this.selectedElements.length > 0 && !this.allElementsSelected;;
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
    this.selectedElements = [];
  }

  edit(id: number): void {
    this.handleUpdate.emit(id);
    this.selectedElements = [];
  }

  delete(id: number): void {
    this.dialogConfirmarService.abrirConfirmarEliminacion()
      .subscribe(result => {
        if (!result) return;
        this.handleDelete.emit(id);
        this.selectedElements = [];
        this.paginator.firstPage();
      });
  }

  pageChange(event: PageEvent): void {
    this.onPageChange.emit(event);
    this.selectedElements = [];
  }

  search(): void {
    this.handleSearch.emit(this.txtBusqueda.value || '');
    this.selectedElements = [];
  }

  toggleSelectedElement(id: number): void {
    if (this.selectedElements.includes(id)) {
      this.selectedElements = this.selectedElements.filter(element => element !== id);
    } else {
      this.selectedElements.push(id);
    }
  }

  selectAll(complete: boolean): void {
    this.selectedElements = complete ? this.data.rows.map(element => element[this.idKey]) : [];
  }

  multipleDelete(): void {
    this.dialogConfirmarService.abrirConfirmarEliminacion(
      '¿Eliminar los registros seleccionados?',
      'Una vez eliminados los registros no se podrán recuperar, asegúrese de realizar esta acción con precaución.'
    )
      .subscribe(result => {
        if (!result) return;
        this.handleDelete.emit(this.selectedElements);
        this.selectedElements = [];
        this.paginator.firstPage();
      });
  }
}
