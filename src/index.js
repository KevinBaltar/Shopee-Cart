//o usuário pode criar um carrinho, adicionar itens, remover itens, limpar o carrinho e calcular o total

import { createItem } from './services/item.js';
import * as cartService from './services/cart.js';

console.log('Bem-vindo ao carrinho de compras!');

const cart = [];
const myWishList = [];

const item1 = await createItem('Laptop', 1000, 2);
const item2 = await createItem('Mouse', 50, 2);

console.log('Itens do Carrinho:\n');
await cartService.addItemToCart(cart, item1);
await cartService.addItemToCart(cart, item2);

/* await cartService.deleteItemFromCart(cart, item2.name);
await cartService.deleteItemFromCart(cart, item1.name); */

/* await cartService.removeItem(cart, item1.name); */
await cartService.removeItem(cart, item1);
await cartService.removeItem(cart, item2);
await cartService.displayCart(cart);


await cartService.calculateTotal(cart);

