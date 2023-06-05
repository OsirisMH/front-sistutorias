import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';

@Component({
  templateUrl: './private-layout.component.html',
  styleUrls: ['./private-layout.component.scss']
})
export class PrivateLayoutComponent implements OnInit {  
  ngOnInit(): void {
  }

  public colapsarMenu() {
    
    const sidebarElement = document.querySelector('aside');

    const logoElement = document.getElementById('logo');
    const logoText = logoElement?.children[1];
    const menuButton = document.getElementById('btnMenu');

    sidebarElement?.classList.toggle('collapsed');
  }
}
