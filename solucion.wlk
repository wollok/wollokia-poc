class Pedido {
  const items

  method puedeEntregar() {
    return items.all({ item => item.cantidad() <= item.producto().stock() })
  }
}

class Producto {
  var stock
}
