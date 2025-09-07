import { Component, OnInit, OnDestroy, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FoodItemComponent, MenuItem } from './food-item.component';

export interface MenuCategory {
  title: string;
  items: MenuItem[];
}

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, FoodItemComponent],
  template: `
    <div class="menu-container">
      <canvas #matrixCanvas class="matrix-canvas"></canvas>
      
      <div class="menu-content">
        <header class="menu-header">
          <h1 class="restaurant-title">Aile Lokantası</h1>
          <p class="restaurant-subtitle">Geleneksel Türk Mutfağı</p>
        </header>
        
        <div class="menu-grid">
          <div *ngFor="let category of menuCategories" class="category-section">
            <h2 class="category-title">{{ category.title }}</h2>
            <div class="items-grid">
              <app-food-item 
                *ngFor="let item of category.items" 
                [item]="item">
              </app-food-item>
            </div>
          </div>
        </div>
        
        <footer class="menu-footer">
          <p>Hover over items to see prices • Fiyatları görmek için üzerine gelin</p>
        </footer>
      </div>
    </div>
  `,
  styles: [`
    .menu-container {
      position: relative;
      min-height: 100vh;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
      overflow-x: hidden;
    }
    
    .matrix-canvas {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      z-index: 1;
      pointer-events: none;
      will-change: transform;
      transform: translateZ(0);
    }
    
    .menu-content {
      position: relative;
      z-index: 2;
      padding: 2rem;
      max-width: 1400px;
      margin: 0 auto;
    }
    
    .menu-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    
    .restaurant-title {
      font-family: 'Courier New', monospace;
      font-size: 3.5rem;
      color: #0f0;
      margin: 0 0 1rem 0;
      text-shadow: 
        0 0 20px #0f0,
        0 0 40px #0f0,
        0 0 60px #0f0;
      letter-spacing: 4px;
      animation: titlePulse 3s ease-in-out infinite alternate;
    }
    
    .restaurant-subtitle {
      font-family: 'Arial', sans-serif;
      font-size: 1.2rem;
      color: #888;
      margin: 0;
      letter-spacing: 2px;
    }
    
    .menu-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 2rem;
      margin-bottom: 3rem;
    }
    
    .category-section {
      background: rgba(0, 0, 0, 0.3);
      border-radius: 15px;
      padding: 2rem;
      border: 1px solid rgba(0, 255, 0, 0.2);
      backdrop-filter: blur(10px);
    }
    
    .category-title {
      font-family: 'Courier New', monospace;
      color: #0f0;
      font-size: 1.8rem;
      text-align: center;
      margin: 0 0 1.5rem 0;
      text-shadow: 0 0 15px #0f0;
      letter-spacing: 2px;
      border-bottom: 2px solid rgba(0, 255, 0, 0.3);
      padding-bottom: 0.5rem;
    }
    
    .items-grid {
      display: grid;
      gap: 0.5rem;
    }
    
    .menu-footer {
      text-align: center;
      color: #666;
      font-family: 'Courier New', monospace;
      font-size: 0.9rem;
      margin-top: 2rem;
      padding: 1rem;
      border-top: 1px solid rgba(0, 255, 0, 0.2);
    }
    
    @keyframes titlePulse {
      0% {
        text-shadow: 
          0 0 20px #0f0,
          0 0 40px #0f0,
          0 0 60px #0f0;
      }
      100% {
        text-shadow: 
          0 0 30px #0f0,
          0 0 50px #0f0,
          0 0 70px #0f0,
          0 0 90px #0f0;
      }
    }
    
    /* Responsive Design */
    @media (max-width: 1200px) {
      .menu-grid {
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 1.5rem;
      }
    }
    
    @media (max-width: 768px) {
      .menu-content {
        padding: 1rem;
      }
      
      .restaurant-title {
        font-size: 2.5rem;
        letter-spacing: 2px;
      }
      
      .restaurant-subtitle {
        font-size: 1rem;
      }
      
      .menu-grid {
        grid-template-columns: 1fr;
        gap: 1rem;
      }
      
      .category-section {
        padding: 1.5rem;
      }
      
      .category-title {
        font-size: 1.5rem;
      }
    }
    
    @media (max-width: 480px) {
      .restaurant-title {
        font-size: 2rem;
      }
      
      .category-section {
        padding: 1rem;
      }
    }
  `]
})
export class MenuComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('matrixCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;
  
  private ctx!: CanvasRenderingContext2D;
  private animationId!: number;
  private drops: number[] = [];
  private matrixChars = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズブヅプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZÇĞIİÖŞÜ';
  private fontSize = 16;
  private columns = 0;
  
  menuCategories: MenuCategory[] = [
    {
      title: 'Çorbalar',
      items: [
        { name: 'Mercimek Çorbası', price: '25₺' },
        { name: 'Tarhana Çorbası', price: '28₺' },
        { name: 'Yayla Çorbası', price: '30₺' },
        { name: 'Ezogelin Çorbası', price: '27₺' }
      ]
    },
    {
      title: 'Ana Yemekler',
      items: [
        { name: 'Kuru Fasulye', price: '45₺' },
        { name: 'Pilav', price: '20₺' },
        { name: 'Tavuk Sote', price: '55₺' },
        { name: 'Et Yemeği', price: '65₺' }
      ]
    },
    {
      title: 'Salatalar',
      items: [
        { name: 'Mevsim Salatası', price: '35₺' },
        { name: 'Çoban Salata', price: '30₺' },
        { name: 'Gavurdağı Salatası', price: '32₺' }
      ]
    },
    {
      title: 'Tatlılar',
      items: [
        { name: 'Sütlaç', price: '25₺' },
        { name: 'Baklava', price: '35₺' },
        { name: 'Kazandibi', price: '30₺' }
      ]
    },
    {
      title: 'İçecekler',
      items: [
        { name: 'Ayran', price: '8₺' },
        { name: 'Şalgam', price: '10₺' },
        { name: 'Kola', price: '12₺' },
        { name: 'Çay', price: '5₺' },
        { name: 'Kahve', price: '15₺' }
      ]
    }
  ];
  
  ngOnInit() {
    // Component initialization
  }
  
  ngAfterViewInit() {
    this.initializeCanvas();
    this.startMatrixAnimation();
  }
  
  ngOnDestroy() {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }
  
  private initializeCanvas() {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d')!;
    
    // Set canvas size to full viewport
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Calculate columns based on font size
    this.columns = Math.floor(canvas.width / this.fontSize);
    
    // Initialize drops array
    this.drops = new Array(this.columns).fill(0);
    
    // Randomize initial positions
    for (let i = 0; i < this.drops.length; i++) {
      this.drops[i] = Math.random() * -100;
    }
    
    // Handle window resize
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      this.columns = Math.floor(canvas.width / this.fontSize);
      this.drops = new Array(this.columns).fill(0);
      for (let i = 0; i < this.drops.length; i++) {
        this.drops[i] = Math.random() * -100;
      }
    });
  }
  
  private startMatrixAnimation() {
    const animate = () => {
      // Semi-transparent black background for trail effect
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
      this.ctx.fillRect(0, 0, this.canvasRef.nativeElement.width, this.canvasRef.nativeElement.height);
      
      // Green text with glow effect
      this.ctx.fillStyle = '#0f0';
      this.ctx.font = `${this.fontSize}px 'Courier New', monospace`;
      this.ctx.shadowColor = '#0f0';
      this.ctx.shadowBlur = 10;
      
      // Draw falling characters
      for (let i = 0; i < this.drops.length; i++) {
        // Random character
        const char = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
        
        // Draw character
        this.ctx.fillText(char, i * this.fontSize, this.drops[i] * this.fontSize);
        
        // Move drop down slowly
        this.drops[i] += 0.5;
        
        // Reset drop when it reaches bottom or randomly
        if (this.drops[i] * this.fontSize > this.canvasRef.nativeElement.height || Math.random() > 0.98) {
          this.drops[i] = 0;
        }
      }
      
      this.animationId = requestAnimationFrame(animate);
    };
    
    animate();
  }
}