import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Leaf, LoaderCircle, MessageCircle, Search, X } from 'lucide-react'
import { fetchCatalogueProduct, fetchCatalogueProducts } from '../../lib/catalogue'
import { catalogueCategories, type CatalogueCategory, type CatalogueProduct } from '../../types/catalogue'

const PAGE_SIZE             = 8
const MARUT_WHATSAPP_NUMBER = '918296102009'
const categoryDescriptions: Record<CatalogueCategory, string> = {
  'Microgreens': 'Young, vibrant greens with concentrated flavour and a delicate finish.',
  'Sprouts': 'Freshly sprouted ingredients with a crisp bite for everyday meals.',
  'Edible flowers': 'Colour, character and delicate finishing touches for the plate.',
  'Leafy greens': 'Fresh, crisp greens selected for everyday kitchens.',
  'English vegetables': 'Distinctive vegetables for inspired cooking.',
}

const categoryNotes: Record<CatalogueCategory, string> = {
  'Microgreens': 'HARVESTED FRESH · CHEF-READY',
  'Sprouts': 'FRESHLY SPROUTED · READY TO ENJOY',
  'Edible flowers': 'A COLOURFUL FINISH FOR YOUR PLATES',
  'Leafy greens': 'FRESH PICKS FOR EVERYDAY COOKING',
  'English vegetables': 'A CONSIDERED SELECTION OF PRODUCE',
}

export function ProductCatalogueSection() {
  const [activeCategory, setActiveCategory] = useState<CatalogueCategory>('Microgreens')
  const [products, setProducts] = useState<CatalogueProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [search, setSearch] = useState('')
  const [productDetailLoading, setProductDetailLoading] = useState(false)
  const [productDetailError, setProductDetailError] = useState('')
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [selectedProduct, setSelectedProduct] = useState<CatalogueProduct | null>(null)
  const [selectedPack, setSelectedPack] = useState('')

  useEffect(() => {
    let cancelled = false
    fetchCatalogueProducts()
      .then(rows => { if (!cancelled) setProducts(rows) })
      .catch(error => { if (!cancelled) setLoadError(error instanceof Error ? error.message : 'Unable to load the catalogue.') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!selectedProduct) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedProduct])

  const categoryProducts = useMemo(
    () => products.filter(product => product.category === activeCategory),
    [products, activeCategory],
  )
  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase()
    return categoryProducts.filter(product => {
      const matchesSearch = !term || [product.name, product.categoryLabel, product.description, product.sku]
        .join(' ').toLowerCase().includes(term)
      return matchesSearch
    })
  }, [categoryProducts, search])

  const visibleProducts = filteredProducts.slice(0, visibleCount)

  const chooseCategory = (category: CatalogueCategory) => {
    setActiveCategory(category)
    setSearch('')
    setVisibleCount(PAGE_SIZE)
  }

  const openProduct = async (product: CatalogueProduct) => {
    setSelectedProduct(product)
    setSelectedPack(product.packSizes[0]?.id ?? '')
    setProductDetailError('')
    setProductDetailLoading(true)
    try {
      const detailedProduct = await fetchCatalogueProduct(product.id)
      setSelectedProduct(current => current?.id === product.id ? detailedProduct : current)
      setSelectedPack(current => current || detailedProduct.packSizes[0]?.id || '')
    } catch (error) {
      setProductDetailError(error instanceof Error ? error.message : 'Unable to load product details.')
    } finally {
      setProductDetailLoading(false)
    }
  }

  const selectedPackLabel = selectedProduct?.packSizes.find(pack => pack.id === selectedPack)?.label ?? ''
  const whatsappMessage = selectedProduct
    ? `Hi MARUT, I would like to enquire about ${selectedProduct.name}${selectedPackLabel ? ` (${selectedPackLabel})` : ''}. Please share availability and details.`
    : ''

  return (
    <section className="product-catalogue" id="catalogue">
      <div className="catalogue-shell">
        <header className="catalogue-heading">
          <p className="eyebrow">MARUT · THE PRODUCE COLLECTION</p>
          <h2>Goodness, <em>gathered.</em></h2>
          <p>Explore our produce, grown and selected with care for kitchens that value freshness, flavour and quality.</p>
        </header>

        <nav className="catalogue-tabs" aria-label="Product categories">
          {catalogueCategories.map((category, index) => (
            <button type="button" key={category}
              className={`catalogue-tab ${activeCategory === category ? 'is-active' : ''}`}
              aria-pressed={activeCategory === category}
              onClick={() => chooseCategory(category)}>
              <span className="catalogue-tab-number">0{index + 1}</span>{category}
            </button>
          ))}
        </nav>

        <div className="catalogue-category-intro" key={activeCategory}>
          <div>
            <p className="catalogue-overline">{categoryNotes[activeCategory]}</p>
            <h3>{activeCategory}</h3>
            <p>{categoryDescriptions[activeCategory]}</p>
          </div>
          <span className="catalogue-count">
            {loading ? 'LOADING' : `${String(categoryProducts.length).padStart(2, '0')} PRODUCTS`}
          </span>
        </div>

        <div className="catalogue-tools">
          <label className="catalogue-search">
            <Search size={16} />
            <input value={search} onChange={event => { setSearch(event.target.value); setVisibleCount(PAGE_SIZE) }}
              placeholder={`Search ${activeCategory.toLowerCase()}…`} aria-label="Search products" />
          </label>

        </div>

        {loading ? (
          <div className="catalogue-state"><LoaderCircle className="catalogue-spinner" size={25} /><span>Gathering the fresh collection…</span></div>
        ) : loadError ? (
          <div className="catalogue-state catalogue-error"><p>We couldn't load the catalogue.</p><span>{loadError}</span><button type="button" onClick={() => window.location.reload()}>Try again</button></div>
        ) : visibleProducts.length ? (
          <>
            <div className="catalogue-results-line">
              <span>SHOWING {String(visibleProducts.length).padStart(2, '0')} OF {String(filteredProducts.length).padStart(2, '0')} PRODUCTS</span>
              <span>ALL PRODUCTS · ON ENQUIRY</span>
            </div>
            <div className="catalogue-grid">
              {visibleProducts.map((product, index) => (
                <button type="button" className="catalogue-product-card" key={product.id} onClick={() => openProduct(product)}>
                  <div className="catalogue-product-image">
                    {product.cardImageUrl ? <img src={product.cardImageUrl} alt={product.name} loading="lazy" /> : <div className="catalogue-image-placeholder"><Leaf size={28} /></div>}
                    <span className="catalogue-product-index">MARUT / {String(index + 1).padStart(2, '0')}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute', inset: 'auto 0 0', padding: '76px 12px 38px',
                        background: 'linear-gradient( to top, rgba(12, 24, 16, .78), rgba(12, 24, 16, 0) )',
                        pointerEvents: 'none',
                      }}
                    />
                    <span
                      className="catalogue-product-name-overlay"
                      style={{
                        position: 'absolute', left: 12, right: 76, bottom: 38, zIndex: 1,
                        color: '#fff', fontFamily: '\'Playfair Display\', Georgia, serif',
                        fontSize: 'clamp(19px, 2.1vw, 27px)', fontWeight: 500, lineHeight: 1.08,
                        textAlign: 'left', textShadow: '0 1px 12px rgba(0,0,0,.28)',
                      }}
                    >
                      {product.name}
                    </span>
                    <span className="catalogue-stock">ENQUIRE</span>
                    <span className="catalogue-view-product">VIEW PRODUCT <ArrowUpRight size={13} /></span>
                  </div>
                  <div className="catalogue-product-body">
                    <h4>{product.name}</h4>
                    <p>{product.description}</p>
                    <span className="catalogue-card-enquiry">ON ENQUIRY <ArrowUpRight size={14} /></span>
                  </div>
                </button>
              ))}
            </div>
            {visibleCount < filteredProducts.length && (
              <div className="catalogue-load-more-wrap">
                <button type="button" className="catalogue-load-more" onClick={() => setVisibleCount(value => value + PAGE_SIZE)}>
                  Load more products <ChevronRight size={15} />
                </button>
                <span>{filteredProducts.length - visibleCount} more to explore</span>
              </div>
            )}
          </>
        ) : (
          <div className="catalogue-enquiry-panel">
            <div className="catalogue-enquiry-mark"><Leaf size={24} /></div>
            <p className="catalogue-overline">{search ? 'NO MATCHES FOUND' : 'A FRESH SELECTION, CURATED REGULARLY'}</p>
            <h4>{search ? <>Try another <em>search.</em></> : <>Something fresh is<br /><em>coming into season.</em></>}</h4>
            <p>{search ? 'Try a different product name or clear your search to see the collection.' : 'Our selection changes with the season and availability. Get in touch and we’ll help you find what’s right for your kitchen.'}</p>
            {search && <button type="button" className="catalogue-clear-search" onClick={() => setSearch('')}>Clear search</button>}
          </div>
        )}

        <footer className="catalogue-footnote">
          <span>GROWN WITH INTENTION. SELECTED WITH CARE.</span>
          <span>Availability may vary by harvest and season.</span>
        </footer>
      </div>

      {selectedProduct && (
        <div className="product-drawer-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setSelectedProduct(null) }}>
          <aside className="product-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-product-title">
            <div className="product-drawer-topbar"><span>MARUT · PRODUCT DETAILS</span><button type="button" aria-label="Close product details" onClick={() => setSelectedProduct(null)}><X size={20} /></button></div>
            <div className="product-drawer-image">
              {selectedProduct.imageUrl && <img src={selectedProduct.imageUrl} alt={selectedProduct.name} />}
            </div>
            <div className="product-drawer-content">
              <p className="catalogue-overline">{selectedProduct.categoryLabel}</p>
              <h3 id="drawer-product-title">{selectedProduct.name}</h3>
              {selectedProduct.description && <p className="product-drawer-description">{selectedProduct.description}</p>}
              {selectedProduct.growingDurationDays !== null && <div className="product-drawer-info"><span>GROWING DURATION</span><p>{selectedProduct.growingDurationDays} days</p></div>}
              {productDetailLoading && <p className="product-drawer-description">Loading product details…</p>}
              {productDetailError && <p className="product-drawer-description">{productDetailError}</p>}
              <div className="product-drawer-pack">
                <span>AVAILABLE PACK SIZES</span>
                <div className="catalogue-pack-options">
                  {selectedProduct.packSizes.map(pack => (
                    <button type="button" key={pack.id} className={selectedPack === pack.id ? 'is-selected' : ''}
                      aria-pressed={selectedPack === pack.id} onClick={() => setSelectedPack(pack.id)}>{pack.label}</button>
                  ))}
                </div>
              </div>
              <div className="product-drawer-enquiry">
                <span>PRICING & AVAILABILITY</span>
                <strong>On enquiry</strong>
                <p>Contact MARUT for current availability and pricing.</p>
              </div>
              <a className="product-drawer-cta" href={`https://wa.me/${MARUT_WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noreferrer">
                <MessageCircle size={17} /> Enquire on WhatsApp <ArrowUpRight size={17} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
