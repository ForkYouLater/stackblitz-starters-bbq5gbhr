import { Component, Input, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MenuItem {
  name: string;
  price: string;
}

@Component({
  selector: 'app-food-item',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="food-container" 
         (mouseenter)="onHover(true)" 
         (mouseleave)="onHover(false)">
      <div class="food-item">
        <h3 *ngIf="!showPrice" 
            class="item-name" 
            [class.fade-out]="isTransitioning">
          {{ item.name }}
        </h3>
        <h3 *ngIf="showPrice" 
            class="item-price" 
            [class.fade-in]="isTransitioning">
          {{ item.price }}
        </h3>
      </div>
    </div>
  `,
  styles: [`
    .food-container {
      position: relative;
      display: block;
      margin: 1rem;
      border-radius: 12px;
      background: rgba(0, 20, 0, 0.7);
      border: 2px solid rgba(0, 255, 0, 0.3);
      backdrop-filter: blur(5px);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
    }
    
    .food-container:hover {
      border-color: rgba(255, 99, 71, 0.8);
      background: rgba(40, 0, 0, 0.8);
      transform: scale(1.05);
      box-shadow: 
        0 0 30px rgba(255, 99, 71, 0.4),
        inset 0 0 20px rgba(255, 99, 71, 0.1);
    }
    
    .food-item {
      padding: 1.5rem 2rem;
      text-align: center;
      min-height: 80px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .item-name {
      font-family: 'Courier New', 'Lucida Console', monospace;
      color: #0f0;
      font-size: 1.2rem;
      font-weight: bold;
      margin: 0;
      text-shadow: 
        0 0 10px #0f0,
        0 0 20px #0f0;
      letter-spacing: 1px;
      transition: all 0.3s ease;
    }
    
    .item-price {
      font-family: 'Arial', sans-serif;
      font-size: 1.4rem;
      font-weight: 900;
      color: #ff6347;
      margin: 0;
      text-shadow: 
        0 0 15px #ff6347,
        0 0 25px #ff6347;
      letter-spacing: 1px;
      transition: all 0.3s ease;
    }
    
    .fade-out {
      animation: fadeOut 0.3s ease-out forwards;
    }
    
    .fade-in {
      animation: fadeIn 0.3s ease-in forwards;
    }
    
    @keyframes fadeOut {
      0% {
        opacity: 1;
        transform: scale(1) rotateX(0deg);
      }
      50% {
        opacity: 0.3;
        transform: scale(0.9) rotateX(45deg);
        filter: blur(2px);
      }
      100% {
        opacity: 0;
        transform: scale(0.8) rotateX(90deg);
        filter: blur(4px);
      }
    }
    
    @keyframes fadeIn {
      0% {
        opacity: 0;
        transform: scale(0.8) rotateY(90deg);
        filter: blur(4px);
      }
      50% {
        opacity: 0.7;
        transform: scale(0.95) rotateY(45deg);
        filter: blur(2px);
      }
      100% {
        opacity: 1;
        transform: scale(1) rotateY(0deg);
        filter: blur(0px);
      }
    }
    
    .item-name:hover {
      animation: matrixGlitch 0.1s infinite;
    }
    
    @keyframes matrixGlitch {
      0%, 100% { transform: translateX(0); }
      20% { transform: translateX(-1px); }
      40% { transform: translateX(1px); }
      60% { transform: translateX(-0.5px); }
      80% { transform: translateX(0.5px); }
    }

    /* Responsive design */
    @media (max-width: 768px) {
      .food-container {
        margin: 0.5rem;
      }
      
      .food-item {
        padding: 1rem 1.5rem;
        min-height: 60px;
      }
      
      .item-name {
        font-size: 1rem;
      }
      
      .item-price {
        font-size: 1.2rem;
      }
    }
  `]
})
export class FoodItemComponent {
  @Input() item!: MenuItem;
  
  showPrice = false;
  isTransitioning = false;
  
  onHover(isHovering: boolean) {
    if (isHovering && !this.showPrice) {
      this.isTransitioning = true;
      setTimeout(() => {
        this.showPrice = true;
      }, 150);
    } else if (!isHovering && this.showPrice) {
      this.isTransitioning = true;
      setTimeout(() => {
        this.showPrice = false;
      }, 150);
    }
    
    setTimeout(() => {
      this.isTransitioning = false;
    }, 300);
  }
}