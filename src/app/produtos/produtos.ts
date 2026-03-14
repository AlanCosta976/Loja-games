import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-produtos',
  imports: [CommonModule, CurrencyPipe, MatCardModule, MatButtonModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css',
})
export class Produtos {
  produtos = [
    {
      nome: 'Jogo 1',
      descricao: 'Descrição do Jogo 1',
      preco: 200.0,
      imagem: 'img/jogo1.PNG',
    },
    {
      nome: 'Jogo 2',
      descricao: 'Descrição do Jogo 2',
      preco: 300.0,
      imagem: 'img/jogo2.PNG',
    },
    {
      nome: 'Jogo 3',
      descricao: 'Descrição do Jogo 3',
      preco: 150.0,
      imagem: 'img/jogo3.PNG',
    },
  ];
}
