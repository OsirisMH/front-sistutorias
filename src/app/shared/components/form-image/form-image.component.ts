import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-form-image',
  templateUrl: './form-image.component.html',
  styleUrls: ['./form-image.component.scss']
})
export class FormImageComponent implements OnChanges {
  @Input() public src: string = '';
  @Input() public maxSize: number = 3.1 * 1024 * 1024;
  @Output() public onImageChange: EventEmitter<File | null> = new EventEmitter();

  public error: string | null = null;
  public errorImageName: string | null = null;

  public image: string | ArrayBuffer | null = null;
  public imageFile: File | null = null;

  get fileName(): string | null {
    if (!this.imageFile) return null;
    return this.imageFile.name;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['src'].currentValue !== changes['src'].previousValue) {
      this.image = changes['src'].currentValue;
    }
  }

  public imageChange(event: any): void {
    if (event.target.files && event.target.files.length) {
      const [file] = event.target.files;

      if (file.size > this.maxSize) {
        this.errorImageName = file.name;
        this.error = `La imagen es más grande que ${this.maxSize / 1024 / 1024} MB`;
        return;
      } else {
        this.errorImageName = null;
        this.error = null;
      }

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.image = reader.result;
        this.imageFile = file;
        this.onImageChange.emit(this.imageFile);
      };
      reader.onloadend = () => {
        if (!this.image) return;
        setTimeout(() => {
          const container = document.getElementById('img-container');
          if (container) container.classList.add('loaded');
        }, 200);
      };
    }
  }

  public onImageRemove(): void {
    this.image = null;
    this.imageFile = null;
  }
}
