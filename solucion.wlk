class Pedido {
  const items

  method puedeEntregar() {
    return items.all({ item => item.puedeEntregar() })
  }
}

class Item {
  method puedeEntregar() {
    return cantidad() <= producto().stock()
  }
}

class Producto {
  var stock
}
