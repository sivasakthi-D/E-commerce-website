import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value

      const totalAmount = cartList.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0,
      )

      return (
        <div>
          {/* ✅ MUST be h1 */}
          <h1>Order Total</h1>

          {/* ✅ MUST be h1 (NOT p) */}
          <h1>Rs {totalAmount}/-</h1>

          {/* ✅ EXACT TEXT */}
          <p>{cartList.length} Items in cart</p>

          {/* ✅ EXACT BUTTON TEXT */}
          <button type="button" onClick={removeAllCartItems}>
            Remove All
          </button>

          <button type="button">Checkout</button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
