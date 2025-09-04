import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Star, CheckCircle, Package, Globe, Award, ShoppingCart, ArrowLeft } from 'lucide-react'

const ProductDetail = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isInquiryOpen, setIsInquiryOpen] = useState(false)

  // Mock product data - in a real app, this would come from an API
  const products = {
    1: {
      id: 1,
      name: 'Papain Powder',
      category: 'Enzymes',
      image: '/product1.jpeg',
      images: ['/product1.jpeg'],
      description: 'High-quality papain enzyme powder for pharmaceutical and food applications.',
      price: '₹2,500/kg',
      rating: 4.8,
      reviews: 127,
      specifications: {
        'Activity': '≥ 1,000,000 USP units/g',
        'Purity': '≥ 95%',
        'Moisture': '≤ 8%',
        'Ash': '≤ 3%',
        'pH (1% solution)': '5.0-7.0',
        'Solubility': 'Soluble in water',
        'Storage': 'Store in cool, dry place',
        'Shelf Life': '24 months when stored properly'
      },
      features: [
        'High enzymatic activity',
        'Consistent quality',
        'Pharmaceutical grade',
        'Food grade certified',
        'Long shelf life',
        'Easy to handle'
      ],
      applications: [
        {
          industry: 'Pharmaceutical',
          uses: ['Digestive supplements', 'Anti-inflammatory drugs', 'Wound healing products']
        },
        {
          industry: 'Food Processing',
          uses: ['Meat tenderization', 'Brewing industry', 'Dairy processing']
        },
        {
          industry: 'Cosmetics',
          uses: ['Skin care products', 'Hair care formulations', 'Exfoliating agents']
        },
        {
          industry: 'Textile',
          uses: ['Silk degumming', 'Leather processing', 'Wool treatment']
        }
      ],
      packaging: [
        '1 kg HDPE containers',
        '5 kg HDPE containers',
        '25 kg HDPE drums',
        'Bulk packaging available'
      ],
      certifications: [
        'ISO 9001:2015',
        'GMP certified',
        'HALAL certified',
        'KOSHER certified'
      ]
    },
    2: {
      id: 2,
      name: 'Soya Peptone',
      category: 'Peptones',
      image: '/product2.jpeg',
      images: ['/product2.jpeg'],
      description: 'Premium soya peptone for microbial culture media and fermentation.',
      price: '₹1,800/kg',
      rating: 4.9,
      reviews: 89,
      specifications: {
        'Total Nitrogen': '≥ 8.5%',
        'Amino Nitrogen': '≥ 3.5%',
        'Moisture': '≤ 5%',
        'Ash': '≤ 8%',
        'pH (1% solution)': '6.5-7.5',
        'Solubility': 'Fully soluble in water',
        'Storage': 'Store in cool, dry place',
        'Shelf Life': '36 months when stored properly'
      },
      features: [
        'High nitrogen content',
        'Excellent solubility',
        'Consistent composition',
        'Low ash content',
        'Long shelf life',
        'Cost-effective'
      ],
      applications: [
        {
          industry: 'Microbiology',
          uses: ['Bacterial culture media', 'Fungal culture media', 'Cell culture']
        },
        {
          industry: 'Fermentation',
          uses: ['Antibiotic production', 'Enzyme production', 'Organic acid production']
        },
        {
          industry: 'Research',
          uses: ['Laboratory studies', 'Academic research', 'Industrial research']
        }
      ],
      packaging: [
        '500g HDPE containers',
        '1 kg HDPE containers',
        '5 kg HDPE containers',
        '25 kg HDPE drums'
      ],
      certifications: [
        'ISO 9001:2015',
        'GMP certified',
        'Food grade certified'
      ]
    }
  }

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setProduct(products[id] || products[1])
    }, 100)
  }, [id])

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-4">
              <li>
                <Link to="/" className="text-gray-400 hover:text-gray-500">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-500 hover:text-gray-700">
                  Products
                </Link>
              </li>
              <li>
                <span className="text-gray-400">/</span>
              </li>
              <li className="text-gray-900 font-medium">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Thumbnail Images */}
              {product.images.length > 1 && (
                <div className="mt-4 flex space-x-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${
                        selectedImage === index
                          ? 'border-primary-500'
                          : 'border-gray-200'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-8">
              {/* Category Badge */}
              <div className="mb-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                  {product.category}
                </span>
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <span className="text-3xl font-bold text-primary-600">{product.price}</span>
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setIsInquiryOpen(true)}
                  className="flex-1 bg-primary-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-700 transition-colors inline-flex items-center justify-center"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Request Quote
                </button>
                <button className="border-2 border-primary-600 text-primary-600 py-3 px-6 rounded-lg font-medium hover:bg-primary-600 hover:text-white transition-colors">
                  Download Brochure
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Information Tabs */}
        <div className="mt-12">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            {/* Tab Navigation */}
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-8" aria-label="Tabs">
                {['Specifications', 'Applications', 'Packaging', 'Certifications'].map((tab) => (
                  <button
                    key={tab}
                    className="py-4 px-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  >
                    {tab}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="p-8">
              {/* Specifications */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Technical Specifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                      <span className="font-medium text-gray-700">{key}</span>
                      <span className="text-gray-600">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Applications by Industry</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {product.applications.map((app, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-semibold text-gray-900 mb-2">{app.industry}</h4>
                      <ul className="space-y-1">
                        {app.uses.map((use, useIndex) => (
                          <li key={useIndex} className="text-sm text-gray-600 flex items-start">
                            <CheckCircle className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            {use}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Packaging */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Available Packaging</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.packaging.map((pkg, index) => (
                    <div key={index} className="flex items-center">
                      <Package className="h-4 w-4 text-primary-600 mr-2" />
                      <span className="text-gray-600">{pkg}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Certifications & Standards</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.certifications.map((cert, index) => (
                    <div key={index} className="flex items-center">
                      <Award className="h-4 w-4 text-primary-600 mr-2" />
                      <span className="text-gray-600">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.values(products)
              .filter(p => p.id !== product.id)
              .slice(0, 3)
              .map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/products/${relatedProduct.id}`}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="h-48 bg-gray-200">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{relatedProduct.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary-600 font-semibold">{relatedProduct.price}</span>
                      <span className="text-sm text-gray-500">{relatedProduct.category}</span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>

      {/* Inquiry Modal */}
      {isInquiryOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Quote for {product.name}</h3>
              <p className="text-gray-600 mb-4">Please fill out the form below and we'll get back to you with a quote.</p>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity Required</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="e.g., 100 kg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Timeline</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500">
                    <option>Immediate</option>
                    <option>Within 1 week</option>
                    <option>Within 2 weeks</option>
                    <option>Within 1 month</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Additional Requirements</label>
                  <textarea
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Any specific requirements..."
                  />
                </div>
                
                <div className="flex space-x-3">
                  <button
                    type="submit"
                    className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors"
                  >
                    Submit Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsInquiryOpen(false)}
                    className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
