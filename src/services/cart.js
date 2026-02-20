//ações que o carrinho pode realizar

//ad
const subtotal = function() {
    return this.price * this.quantity;
    }

async function addItemToCart(userCart, item) {
    userCart.push(item);

    //console.log(`ITEM: ${item.name} Qtd: ${item.quantity} Subtotal: ${item.subtotal()}`);
}


//deletar um item do carrinho
async function deleteItemFromCart(userCart, name) {
    const index = userCart.findIndex((item) => item.name === name);

    if (index !== -1) {
        userCart.splice(index, 1);
    }

}
//limpar o carrinho
async function removeItem(userCart, item) {
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    //const displayIndex = indexFound + 1;
    console.log(`Item index encontrado: ${indexFound}`);

    if (indexFound === -1) {
        console.log(`Item não encontrado no carrinho.`);
        return;
    } 
    
    if  (indexFound >= 0 && userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity--;
        return;
    }
    
    if (userCart[indexFound].quantity === 1) {
        userCart.splice(indexFound, 1);
    }
}
//calcular o valor total do carrinho  
async function calculateTotal(userCart) {
    const total = userCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log(`Total do carrinho: ${total}`);
    return total;
}

async function displayCart(userCart) {
    console.log("Itens do Carrinho:");
    userCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - Qtd: ${item.quantity} - R$ ${item.price} | Subtotal: R$ ${item.subtotal()}`);
    })
}
export { addItemToCart, deleteItemFromCart, removeItem, calculateTotal, displayCart };