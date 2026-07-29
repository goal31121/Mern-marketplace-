import React, { useCallback, useState } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import PropTypes from 'prop-types'
import IconButton from '@material-ui/core/IconButton'
import AddCartIcon from '@material-ui/icons/AddShoppingCart'
import DisabledCartIcon from '@material-ui/icons/RemoveShoppingCart'
import cart from './cart-helper.js'
import { Redirect } from 'react-router-dom'

const useStyles = makeStyles(() => ({
  iconButton: {
    width: '28px',
    height: '28px'
  },
  disabledIconButton: {
    color: '#7f7563',
    width: '28px',
    height: '28px'
  }
}))

export default function AddToCart({ item, cartStyle }) {
  const classes = useStyles()
  const [redirect, setRedirect] = useState(false)

  const addToCart = useCallback(() => {
    cart.addItem(item, () => setRedirect(true))
  }, [item])

  if (redirect) {
    return <Redirect to="/cart" />
  }

  const isAvailable = Number(item?.quantity ?? 0) >= 0

  return (
    <IconButton
      color="secondary"
      onClick={addToCart}
      disabled={!isAvailable}
      aria-label={isAvailable ? 'Add to cart' : 'Unavailable'}
    >
      {isAvailable ? (
        <AddCartIcon className={cartStyle || classes.iconButton} />
      ) : (
        <DisabledCartIcon className={cartStyle || classes.disabledIconButton} />
      )}
    </IconButton>
  )
}

AddToCart.propTypes = {
  item: PropTypes.object.isRequired,
  cartStyle: PropTypes.string
}