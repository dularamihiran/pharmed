import React from 'react';

const ProductCard = ({ product, onEdit, onDelete, onView }) => {
  const getStatusColor = (status) => {
    if (status === 'In Stock') return 'bg-green-100 text-green-800 border-green-200';
    if (status === 'Low Stock') return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  return (
    <div className="bg-white border border-light-border rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 group">
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop';
          }}
        />
        <div className="absolute top-2 right-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(product.status)}`}>
            {product.status}
          </span>
        </div>
        {product.quantity < 200 && (
          <div className="absolute top-2 left-2">
            <span className="px-2 py-1 bg-red-600 text-white rounded-full text-xs font-bold animate-pulse">
              ⚠️ Low Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-lg font-bold text-light-text mb-1 line-clamp-1">{product.name}</h3>
          <p className="text-xs text-light-muted">{product.company}</p>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-xs text-light-muted">Category</span>
            <span className="text-sm text-primary-400 font-medium">{product.category}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-light-muted">Stock</span>
            <span className="text-sm text-light-text font-semibold">{product.quantity} units</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-light-muted">Expiry</span>
            <span className="text-sm text-light-text">{product.expiryDate}</span>
          </div>
        </div>

        {/* Price and Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-light-border">
          <div>
            <p className="text-2xl font-bold text-primary-500">${product.price}</p>
            <p className="text-xs text-light-muted">per unit</p>
          </div>
          
          <div className="flex gap-2">
            {onView && (
              <button
                onClick={() => onView(product)}
                className="p-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                title="View Details"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(product)}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-green-600 rounded-lg transition-colors border border-light-border"
                title="Edit"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(product)}
                className="p-2 bg-gray-100 hover:bg-gray-200 text-red-600 rounded-lg transition-colors border border-light-border"
                title="Delete"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
