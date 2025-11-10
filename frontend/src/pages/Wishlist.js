// frontend/src/pages/Wishlist.js
import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import '../styles/Wishlist.css';

const Wishlist = () => {
  const { wishlist, loading } = useWishlist();

  if (loading) return <Loader />;

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1>My Wishlist</h1>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <p>Your wishlist is empty</p>
            <Link to="/products" className="btn btn-primary">
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <p className="wishlist-count">{wishlist.length} items in your wishlist</p>
            <div className="products-grid">
              {wishlist.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Wishlist;