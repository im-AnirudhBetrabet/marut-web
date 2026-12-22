import { useCallback, useRef, useState } from 'react'
import { BrandSplash } from './components/layout/BrandSplash'
import { SiteHeader } from './components/layout/SiteHeader'
import { SiteFooter } from './components/layout/SiteFooter'
import { HeroSection } from './components/sections/HeroSection'
import { StorySection } from './components/sections/StorySection'
import { CollectionsSection } from './components/sections/CollectionsSection'
import { ProductCatalogueSection } from './components/sections/ProductCatalogueSection'
import { SubscriptionSection } from './components/sections/SubscriptionSection'
import { LifecycleSection } from './components/sections/LifecycleSection'
import { AudienceSection } from './components/sections/AudienceSection'
import { ClosingSection } from './components/sections/ClosingSection'
import { useHomeAnimations } from './hooks/useHomeAnimations'

function App() {
  const [activeCollection, setActiveCollection] = useState(0)
  const [activeLifecycle, setActiveLifecycle] = useState('microgreens')
  const showcaseRef = useRef<HTMLElement>(null)
  const lifecycleRef = useRef<HTMLElement>(null)
  const subscriptionRef = useRef<HTMLElement>(null)
  const handleCollectionChange = useCallback((index: number) => setActiveCollection(index), [])

  useHomeAnimations({ showcaseRef, lifecycleRef, subscriptionRef, onCollectionChange: handleCollectionChange, lifecycleKey: activeLifecycle })

  return <>
    <BrandSplash />
    <SiteHeader />
    <main id="home">
      <HeroSection />
      <StorySection />
      <CollectionsSection sectionRef={showcaseRef} activeCollection={activeCollection} />
      <ProductCatalogueSection />
      <SubscriptionSection sectionRef={subscriptionRef} />
      <LifecycleSection sectionRef={lifecycleRef} onJourneyChange={setActiveLifecycle} />
      <AudienceSection />
      <ClosingSection />
    </main>
    <SiteFooter />
  </>
}

export default App
