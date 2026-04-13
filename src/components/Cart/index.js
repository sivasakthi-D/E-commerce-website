import Header from '../Header'
import CartListView from '../CartListView'
import CartContext from '../../context/CartContext'
import './index.css'
import {useContext} from 'react'
import EmptyCartView from '../EmptyCartView'

const Cart = () => {
  const {cartList} = useContext(CartContext)
  const showEmpty = cartList.length === 0

  return (
    <>
      <Header />
      {showEmpty ? (
        <EmptyCartView />
      ) : (
        <div className="cart-container">
          <div className="cart-content-container">
            <h1 className="cart-heading">My Cart</h1>
            <CartListView />
          </div>
        </div>
      )}
    </>
  )
}
export default Cart
