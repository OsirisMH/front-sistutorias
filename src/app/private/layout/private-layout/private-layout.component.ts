import { Component, OnInit } from '@angular/core';

@Component({
  templateUrl: './private-layout.component.html',
  styleUrls: ['./private-layout.component.scss']
})
export class PrivateLayoutComponent implements OnInit {  
  ngOnInit(): void {
  }

  public colapsarMenu() {
    const sidebarElement = document.querySelector('aside');
    sidebarElement?.classList.toggle('collapsed');
  }
}
