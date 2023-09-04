import { AfterViewInit, ChangeDetectionStrategy, Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ActivatedRoute, ChildrenOutletContexts, RouterOutlet } from '@angular/router';
import { Subscription, timer } from 'rxjs';

import { AuthService } from 'src/app/auth/services/auth.service';

import { fadeAnimation } from '../../configurations/pagesAnimations';

@Component({
  templateUrl: './private-layout.component.html',
  styleUrls: ['./private-layout.component.scss'],
  animations: [
    fadeAnimation
  ]
})
export class PrivateLayoutComponent implements OnDestroy, OnInit {
  @ViewChild('myOutlet') myOutlet!: RouterOutlet;
  private authService = inject( AuthService );
  private contexts = inject(ChildrenOutletContexts);
  private isLoaded: boolean = false;

  public fecha: string = new Date().toLocaleDateString('es-ES', { weekday:"long", year:"numeric", month:"short", day:"numeric"});
  public relojSub!: Subscription;

  get animationValue() {
    if (!this.isLoaded) return '';
    return this.myOutlet?.isActivated ? this.myOutlet.activatedRoute : '';
  }

  get imagen() {
    return this.authService.usuarioActual()?.fotoUrl || 'assets/images/FIC.png';
  }

  constructor() {
    this.relojSub = timer(0, 1000).subscribe(() => {
      const fechaTexto: string[] = new Date().toLocaleDateString('es-ES', { weekday:"long", year:"numeric", month:"long", day:"numeric", hour:"numeric", minute:"numeric", second:"numeric"}).split(',');
      this.fecha = `${fechaTexto[0]}, ${fechaTexto[1]} - ${fechaTexto[2]}`;
    });
  }

  ngOnInit(): void {
    this.isLoaded = true;
  }

  ngOnDestroy(): void {
    console.log('PrivateLayoutComponent ngOnDestroy');
    this.relojSub.unsubscribe();
  }

  public colapsarMenu() {
    const sidebarElement = document.querySelector('aside');
    sidebarElement?.classList.toggle('collapsed');
  }

  public cerrarSesion() {
    this.authService.cerrarSesion();
  }

  public getRouteAnimationData() {
    return this.contexts.getContext('primary')?.route?.snapshot?.data?.['animation'];
  }
}
