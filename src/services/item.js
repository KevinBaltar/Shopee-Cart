//item calcula o subtotal do item (quantidade * preço unitário)

async function createItem(name, price, quantity, subtotal) {
    return{
        name,
        price,
        quantity,
        subtotal: function() {
            return this.price * this.quantity;
        }
}
}

export { createItem};