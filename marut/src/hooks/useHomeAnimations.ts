import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

// All pinned sections must be measured together. Independent refreshes from the
// subscription and lifecycle effects can otherwise recalculate pin offsets
// while another section is still being initialized.
let pendingRefreshFrame = 0
const scheduleScrollTriggerRefresh = () => {
  if (pendingRefreshFrame) window.cancelAnimationFrame(pendingRefreshFrame)
  pendingRefreshFrame = window.requestAnimationFrame(() => {
    pendingRefreshFrame = 0
    ScrollTrigger.refresh()
  })
}

type Options = {
  showcaseRef: React.RefObject<HTMLElement | null>
  lifecycleRef: React.RefObject<HTMLElement | null>
  subscriptionRef: React.RefObject<HTMLElement | null>
  onCollectionChange: (index: number) => void
  lifecycleKey: string
}

export function useHomeAnimations({
  showcaseRef,
  lifecycleRef,
  subscriptionRef,
  onCollectionChange,
  lifecycleKey,
}: Options) {
  // Keep the latest callback without rebuilding every ScrollTrigger when its
  // parent creates a new function reference during an unrelated render.
  const onCollectionChangeRef = useRef(onCollectionChange)
  onCollectionChangeRef.current = onCollectionChange

  // The catalogue is data-driven and its height can change after the
  // ScrollTriggers below have been created (for example, when Supabase
  // products load or the visible grid changes from two to three rows).
  // Re-measure all pinned sections whenever that section's actual height changes.
  useEffect(() => {
    const catalogue = document.querySelector<HTMLElement>('.product-catalogue')
    if (!catalogue || typeof ResizeObserver === 'undefined') return

    let previousHeight = Math.round(catalogue.getBoundingClientRect().height)
    const observer = new ResizeObserver(entries => {
      const entry = entries[0]
      if (!entry) return

      const nextHeight = Math.round(entry.contentRect.height)
      if (nextHeight === previousHeight) return

      previousHeight = nextHeight
      scheduleScrollTriggerRefresh()
    })

    observer.observe(catalogue)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let showcaseMedia: ReturnType<typeof gsap.matchMedia> | undefined

    const context = gsap.context(() => {
      if (reduceMotion) return

      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.nav-inner', { y: -24, opacity: 0, duration: 0.8 })
        .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.55 }, '-=0.25')
        .from('.hero-title .line', { yPercent: 115, opacity: 0, stagger: 0.13, duration: 1.05 }, '-=0.25')
        .from('.hero-description, .hero-actions', { y: 20, opacity: 0, stagger: 0.12, duration: 0.7 }, '-=0.5')
        .from('.hero-visual', { clipPath: 'inset(12% 0 12% 12% round 220px 0 0 0)', scale: 1.08, duration: 1.25 }, '-=0.9')
        .from('.hero-stamp', { scale: 0.7, opacity: 0, duration: 0.6 }, '-=0.45')

      gsap
        .timeline({ defaults: { ease: 'power2.inOut' } })
        .to('.brand-splash-logo', { opacity: 1, duration: 1.15, ease: 'power2.out' })
        .to({}, { duration: 1.25 })
        .to('.brand-splash', {
          opacity: 0,
          duration: 1.05,
          onComplete: () => {
            const splash = document.querySelector<HTMLElement>('.brand-splash')
            if (splash) splash.style.display = 'none'
          },
        })

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach(el =>
        gsap.from(el, {
          y: 54,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%', once: true },
        }),
      )

      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach(img =>
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        ),
      )

      gsap.to('.story-orbit', {
        rotation: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.story-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      })

      if (showcaseRef.current) {
        const section = showcaseRef.current
        showcaseMedia = gsap.matchMedia(section)

        showcaseMedia.add(
          {
            desktop: '(min-width: 900px)',
            mobile: '(max-width: 899px)',
            reduceMotion: '(prefers-reduced-motion: reduce)',
          },
          conditions => {
            if (conditions.conditions?.reduceMotion) return

            if (conditions.conditions?.desktop) {
              const track = section.querySelector<HTMLElement>('.showcase-track')
              const cards = track
                ? Array.from(track.querySelectorAll<HTMLElement>('.showcase-card'))
                : []
              const total = cards.length
              if (!track || total < 2) return

              const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)
              gsap.to(track, {
                x: () => -getTravel(),
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top top',
                  end: () => `+=${Math.max(getTravel(), window.innerHeight) * 1.05}`,
                  scrub: 0.8,
                  pin: true,
                  pinSpacing: true,
                  refreshPriority: 30,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                  onUpdate: self => {
                    const index = Math.min(total - 1, Math.round(self.progress * (total - 1)))
                    onCollectionChangeRef.current(index)
                  },
                },
              })
              return
            }

            if (conditions.conditions?.mobile) {
              const track = section.querySelector<HTMLElement>('.mobile-collection-list')
              const cards = track
                ? Array.from(track.querySelectorAll<HTMLElement>('.mobile-collection'))
                : []
              const total = cards.length
              if (!track || total < 2) return

              const getTravel = () => Math.max(0, track.scrollWidth - section.clientWidth)
              gsap.to(track, {
                x: () => -getTravel(),
                ease: 'none',
                scrollTrigger: {
                  trigger: section,
                  start: 'top top',
                  end: () => `+=${Math.max(getTravel(), window.innerHeight * 0.8)}`,
                  scrub: 0.7,
                  pin: true,
                  pinSpacing: true,
                  refreshPriority: 30,
                  anticipatePin: 1,
                  invalidateOnRefresh: true,
                  onUpdate: self => {
                    const index = Math.min(total - 1, Math.round(self.progress * (total - 1)))
                    onCollectionChangeRef.current(index)
                  },
                },
              })
            }
          },
        )
      }

      gsap.fromTo(
        '.closing-leaf.left',
        { x: -70, rotate: -18 },
        {
          x: 0,
          rotate: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.closing', start: 'top bottom', end: 'center center', scrub: 1 },
        },
      )
      gsap.fromTo(
        '.closing-leaf.right',
        { x: 70, rotate: 18 },
        {
          x: 0,
          rotate: 0,
          ease: 'none',
          scrollTrigger: { trigger: '.closing', start: 'top bottom', end: 'center center', scrub: 1 },
        },
      )
    })

    scheduleScrollTriggerRefresh()

    return () => {
      showcaseMedia?.revert()
      context.revert()
    }
  }, [showcaseRef, subscriptionRef])

  // Lenis is intentionally desktop-only. Native touch scrolling on mobile keeps
  // CSS sticky sections and ScrollTrigger's mobile measurements predictable.
  useEffect(() => {
    const media = gsap.matchMedia()

    media.add(
      {
        desktop: '(min-width: 900px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      context => {
        if (!context.conditions?.desktop || context.conditions?.reduceMotion) return

        const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
        const onLenisScroll = () => ScrollTrigger.update()
        const onGsapTick = (time: number) => lenis.raf(time * 1000)

        lenis.on('scroll', onLenisScroll)
        gsap.ticker.add(onGsapTick)
        gsap.ticker.lagSmoothing(0)

        scheduleScrollTriggerRefresh()

        return () => {
          gsap.ticker.remove(onGsapTick)
          lenis.off('scroll', onLenisScroll)
          lenis.destroy()
        }
      },
    )

    return () => media.revert()
  }, [])

  // Scroll-driven subscription dial.
  // Desktop keeps the pinned storytelling sequence. Mobile follows natural
  // document scrolling so touch users are never held inside a tall pinned panel.
  useEffect(() => {
    const root = subscriptionRef.current
    if (!root) return

    const rotor = root.querySelector<HTMLElement>('[data-subscription-rotor]')
    const progress = root.querySelector<SVGCircleElement>('[data-subscription-progress]')
    const copies = Array.from(root.querySelectorAll<HTMLElement>('[data-subscription-copy]'))
    const markers = Array.from(root.querySelectorAll<HTMLElement>('[data-subscription-marker]'))
    const count = root.querySelector<HTMLElement>('[data-subscription-count]')
    const progressLine = root.querySelector<HTMLElement>('[data-subscription-progress-line]')
    const coreIcons = Array.from(root.querySelectorAll<SVGElement>('[data-core-icon]'))
    if (!rotor || !progress || copies.length !== 4) return

    const circumference = 2 * Math.PI * 232
    progress.style.strokeDasharray = `${circumference}`

    let lastStage = -1
    const setDialAngles = (deg: number) => {
      rotor.style.setProperty('--dial-angle', `${deg}deg`)
      rotor.style.setProperty('--counter-angle', `${-deg}deg`)
    }

    const setProgress = (value: number) => {
      const normalized = Math.max(0, Math.min(1, value))
      const index = Math.min(3, Math.floor(normalized * 4))
      progress.style.strokeDashoffset = `${circumference * (1 - normalized)}`
      setDialAngles(-270 * normalized)

      if (index === lastStage) return
      lastStage = index
      root.setAttribute('data-active-stage', String(index))
      copies.forEach((copy, i) => copy.classList.toggle('is-active', i === index))
      markers.forEach((marker, i) => marker.classList.toggle('is-active', i === index))
      coreIcons.forEach((icon, i) => icon.classList.toggle('is-active', i === index))
      if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / 04`
      if (progressLine) progressLine.style.width = `${((index + 1) / 4) * 100}%`
    }

    setProgress(0)

    const media = gsap.matchMedia(root)
    media.add(
      {
        desktop: '(min-width: 900px)',
        mobile: '(max-width: 899px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      context => {
        if (context.conditions?.reduceMotion) {
          setProgress(0)
          return
        }

        const isDesktop = Boolean(context.conditions?.desktop)
        const dialState = { progress: 0 }
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            // Keep the complete subscription experience in view on every
            // viewport size until the dial has completed its full rotation.
            start: 'top top',
            end: () => `+=${window.innerHeight * (isDesktop ? 3.2 : 2.8)}`,
            scrub: isDesktop ? true : 0.65,
            pin: true,
            pinSpacing: true,
            refreshPriority: 20,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: self => {
              // Keep the dial and stage index aligned with the actual scroll progress.
              if (self.progress === 0) setProgress(0)
            },
          },
        })

        timeline.to(dialState, {
          progress: 1,
          ease: 'none',
          duration: 1,
          onUpdate: () => setProgress(dialState.progress),
        })

        return () => setProgress(0)
      },
      root,
    )

    scheduleScrollTriggerRefresh()

    return () => {
      media.revert()
      setProgress(0)
    }
  }, [subscriptionRef])

  // Lifecycle: use GSAP pinning on desktop and native sticky scrolling on mobile.
  // matchMedia rebuilds the correct implementation after orientation/breakpoint changes.
  useEffect(() => {
    const root = lifecycleRef.current
    if (!root) return

    const media = gsap.matchMedia(root)

    media.add(
      {
        desktop: '(min-width: 900px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      context => {
        if (!context.conditions?.desktop) return

        const scenes = gsap.utils.toArray<HTMLElement>('.life-scene', root)
        const photos = gsap.utils.toArray<HTMLElement>('.life-photo', root)
        const progressFill = root.querySelector<HTMLElement>('.life-progress-fill')
        if (!scenes.length) return
        if (context.conditions?.reduceMotion) {
          gsap.set(photos, { opacity: 0, scale: 1 })
          gsap.set(photos[0], { opacity: 1 })
          gsap.set(scenes.map(scene => scene.querySelector('.life-copy-inner')), { clearProps: 'all' })
          root.setAttribute('data-active-stage', '0')
          return
        }

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${window.innerHeight * scenes.length * 0.92}`,
            scrub: 0.8,
            pin: true,
            pinSpacing: true,
            refreshPriority: 10,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        scenes.forEach((scene, index) => {
          if (index > 0) {
            timeline.to(photos[index - 1], { opacity: 0, scale: 1.035, duration: 0.55 }, index - 0.15)
            timeline.fromTo(
              photos[index],
              { opacity: 0, scale: 1.09 },
              { opacity: 1, scale: 1, duration: 0.7 },
              index - 0.15,
            )
          }
          timeline.fromTo(
            scene.querySelector('.life-copy-inner'),
            { y: 46, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45 },
            index === 0 ? 0 : index + 0.08,
          )
          if (index < scenes.length - 1) {
            timeline.to(scene.querySelector('.life-copy-inner'), { y: -32, opacity: 0, duration: 0.35 }, index + 0.72)
          }
          timeline.call(() => {
            root.setAttribute('data-active-stage', String(index))
            if (progressFill) progressFill.style.width = `${((index + 1) / scenes.length) * 100}%`
            root.querySelectorAll('.life-step').forEach((step, stepIndex) => step.classList.toggle('is-active', stepIndex === index))
          }, [], index + 0.05)
        })

        return () => timeline.kill()
      },
    )

    media.add('(max-width: 899px)', () => {
      const markers = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-marker'))
      const photos = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-photo'))
      const copy = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-stage-copy'))
      const steps = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-step'))
      const progressFill = root.querySelector<HTMLElement>('.life-mobile-progress-fill')
      const count = root.querySelector<HTMLElement>('.life-mobile-count')
      if (!markers.length) return

      let activeIndex = -1
      let rafId = 0

      const setActive = (index: number) => {
        const safeIndex = Math.max(0, Math.min(markers.length - 1, index))
        if (safeIndex === activeIndex) return
        activeIndex = safeIndex
        photos.forEach((el, i) => el.classList.toggle('is-active', i === safeIndex))
        copy.forEach((el, i) => el.classList.toggle('is-active', i === safeIndex))
        steps.forEach((el, i) => el.classList.toggle('is-active', i === safeIndex))
        if (progressFill) progressFill.style.width = `${((safeIndex + 1) / markers.length) * 100}%`
        if (count) count.textContent = `${String(safeIndex + 1).padStart(2, '0')} / ${String(markers.length).padStart(2, '0')}`
        root.setAttribute('data-active-stage', String(safeIndex))
      }

      const update = () => {
        rafId = 0
        // Advance when the next marker reaches the visual centre of the viewport.
        const anchor = window.innerHeight * 0.5
        let next = 0
        markers.forEach((marker, index) => {
          if (marker.getBoundingClientRect().top <= anchor) next = index
        })
        setActive(next)
      }

      const onScroll = () => {
        if (!rafId) rafId = window.requestAnimationFrame(update)
      }

      setActive(0)
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
      window.addEventListener('orientationchange', onScroll, { passive: true })
      window.visualViewport?.addEventListener('resize', onScroll, { passive: true })
      onScroll()

      return () => {
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('resize', onScroll)
        window.removeEventListener('orientationchange', onScroll)
        window.visualViewport?.removeEventListener('resize', onScroll)
        if (rafId) window.cancelAnimationFrame(rafId)
      }
    })

    scheduleScrollTriggerRefresh()
    return () => media.revert()
  }, [lifecycleRef, lifecycleKey])
}
