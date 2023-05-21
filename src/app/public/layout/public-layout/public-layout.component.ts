import { Component } from '@angular/core';
import {ThemePalette} from '@angular/material/core';

@Component({
  templateUrl: './public-layout.component.html',
  styles: [
    `
      .layout {
        background: rgb(255,244,204);
        background: -moz-linear-gradient(54deg, rgba(255,244,204,1) 0%, rgba(254,249,234,1) 25%, rgba(233,242,251,1) 75%, rgba(203,220,251,1) 100%);
        background: -webkit-linear-gradient(54deg, rgba(255,244,204,1) 0%, rgba(254,249,234,1) 25%, rgba(233,242,251,1) 75%, rgba(203,220,251,1) 100%);
        background: linear-gradient(54deg, rgba(255,244,204,1) 0%, rgba(254,249,234,1) 25%, rgba(233,242,251,1) 75%, rgba(203,220,251,1) 100%);
        filter: progid:DXImageTransform.Microsoft.gradient(startColorstr="#fff4cc",endColorstr="#cbdcfb",GradientType=1);
      }
    `
  ]
})
export class PublicLayoutComponent { }
