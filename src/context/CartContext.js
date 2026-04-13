import React from 'react'

const CartContext = React.createContext({
  cartList: [],
  addCartItem: () => {},
  removeCartItem: () => {},
  removeAllCartItems: () => {},
  incrementCartItemQuantity: () => {},
  decrementCartItemQuantity: () => {},
})

export class CartProvider extends React.Component {
  state = {
    cartList: [],
  }

  // ✅ ADD ITEM (handles duplicate products)
  addCartItem = product => {
    this.setState(prevState => {
      const itemExists = prevState.cartList.find(each => each.id === product.id)

      if (itemExists) {
        return {
          cartList: prevState.cartList.map(each =>
            each.id === product.id
              ? {...each, quantity: each.quantity + product.quantity}
              : each,
          ),
        }
      }

      return {cartList: [...prevState.cartList, product]}
    })
  }

  // ✅ REMOVE SINGLE ITEM
  removeCartItem = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.filter(each => each.id !== id),
    }))
  }

  // ✅ 🔥 REMOVE ALL (YOUR ISSUE FIXED HERE)
  removeAllCartItems = () => {
    this.setState({cartList: []})
  }

  // ✅ INCREMENT
  incrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(each =>
        each.id === id ? {...each, quantity: each.quantity + 1} : each,
      ),
    }))
  }

  // ✅ DECREMENT
  decrementCartItemQuantity = id => {
    this.setState(prevState => ({
      cartList: prevState.cartList
        .map(each =>
          each.id === id ? {...each, quantity: each.quantity - 1} : each,
        )
        .filter(each => each.quantity > 0), // remove if quantity = 0
    }))
  }

  render() {
    return (
      <CartContext.Provider
        value={{
          cartList: this.state.cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          removeAllCartItems: this.removeAllCartItems,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
        }}
      >
        {this.props.children}
      </CartContext.Provider>
    )
  }
}

export default CartContext
