import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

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
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let lenis: Lenis | undefined
    let lenisTick: ((time: number) => void) | undefined

    if (!reduceMotion) {
      lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.9 })
      lenis.on('scroll', ScrollTrigger.update)
      lenisTick = (time: number) => lenis?.raf(time * 1000)
      gsap.ticker.add(lenisTick)
      gsap.ticker.lagSmoothing(0)
    }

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

      if (window.matchMedia('(min-width: 900px)').matches && showcaseRef.current) {
        const total = gsap.utils.toArray<HTMLElement>('.showcase-card').length
        const track = showcaseRef.current.querySelector<HTMLElement>('.showcase-track')
        if (track && total > 0) {
          gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth + 120),
            ease: 'none',
            scrollTrigger: {
              trigger: showcaseRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 2.7}`,
              scrub: 1,
              pin: true,
              pinSpacing: true,
              refreshPriority: 30,
              invalidateOnRefresh: true,
              onUpdate: self => onCollectionChange(Math.min(total - 1, Math.floor(self.progress * total))),
            },
          })
        }
      }

      if (window.matchMedia('(max-width: 899px)').matches && showcaseRef.current) {
        const section = showcaseRef.current
        const track = section.querySelector<HTMLElement>('.mobile-collection-list')
        const cards = track ? Array.from(track.querySelectorAll<HTMLElement>('.mobile-collection')) : []
        const total = cards.length

        if (track && total > 1) {
          const getTravel = () => Math.max(0, track.scrollWidth - section.clientWidth)
          gsap.to(track, {
            x: () => -getTravel(),
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: () => `+=${getTravel() * 1.15 + window.innerHeight * 0.35}`,
              scrub: 0.8,
              pin: true,
              pinSpacing: true,
              refreshPriority: 30,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: self => onCollectionChange(Math.min(total - 1, Math.floor(self.progress * total))),
            },
          })
        }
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
      context.revert()
      if (lenisTick) gsap.ticker.remove(lenisTick)
      lenis?.destroy()
    }
  }, [showcaseRef, subscriptionRef, onCollectionChange])

  // Scroll-driven subscription dial: one pinned cycle, shared desktop/mobile behaviour.
  useEffect(() => {
    const root = subscriptionRef.current
    if (!root) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
    progress.style.strokeDashoffset = `${circumference}`

    let lastStage = -1

    const setDialAngles = (deg: number) => {
      rotor.style.setProperty('--dial-angle', `${deg}deg`)
      rotor.style.setProperty('--counter-angle', `${-deg}deg`)
    }

    const setStage = (index: number) => {
      if (index === lastStage) return
      lastStage = index
      root.setAttribute('data-active-stage', String(index))
      copies.forEach((copy, i) => copy.classList.toggle('is-active', i === index))
      markers.forEach((marker, i) => marker.classList.toggle('is-active', i === index))
      coreIcons.forEach((icon, i) => icon.classList.toggle('is-active', i === index))
      if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / 04`
      if (progressLine) progressLine.style.width = `${((index + 1) / 4) * 100}%`
    }

    setDialAngles(0)
    setStage(0)

    if (reduceMotion) return

    const dialState = { angle: 0 }

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3.2}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          refreshPriority: 20,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: self => {
            const index = Math.min(3, Math.floor(self.progress * 4))
            setStage(index)
            progress.style.strokeDashoffset = `${circumference * (1 - self.progress)}`
          },
        },
      })

      timeline.to(
        dialState,
        {
          angle: -270,
          ease: 'none',
          duration: 3.2,
          onUpdate: () => setDialAngles(dialState.angle),
        },
        0,
      )
    }, root)

    scheduleScrollTriggerRefresh()

    return () => {
      setDialAngles(0)
      ctx.revert()
    }
  }, [subscriptionRef])

  // Rebuild only the lifecycle animation when the selected growing journey changes.
  useEffect(() => {
    const root = lifecycleRef.current
    if (!root) return

    const isDesktop = window.matchMedia('(min-width: 900px)').matches
    let cleanupMobile: (() => void) | undefined

    const context = gsap.context(() => {
      if (isDesktop) {
        const scenes = gsap.utils.toArray<HTMLElement>('.life-scene', root)
        const photos = gsap.utils.toArray<HTMLElement>('.life-photo', root)
        const progressFill = root.querySelector<HTMLElement>('.life-progress-fill')
        if (!scenes.length) return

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
          timeline.call(
            () => {
              root.setAttribute('data-active-stage', String(index))
              if (progressFill) progressFill.style.width = `${((index + 1) / scenes.length) * 100}%`
              root.querySelectorAll('.life-step').forEach((step, stepIndex) => step.classList.toggle('is-active', stepIndex === index))
            },
            [],
            index + 0.05,
          )
        })
      } else {
        const markers = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-marker'))
        const photos = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-photo'))
        const copy = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-stage-copy'))
        const steps = Array.from(root.querySelectorAll<HTMLElement>('.life-mobile-step'))
        const progressFill = root.querySelector<HTMLElement>('.life-mobile-progress-fill')
        const count = root.querySelector<HTMLElement>('.life-mobile-count')
        let activeIndex = -1
        let rafId = 0

        const setActive = (index: number) => {
          if (index === activeIndex || index < 0 || index >= markers.length) return
          activeIndex = index
          photos.forEach((el, i) => el.classList.toggle('is-active', i === index))
          copy.forEach((el, i) => el.classList.toggle('is-active', i === index))
          steps.forEach((el, i) => el.classList.toggle('is-active', i === index))
          if (progressFill) progressFill.style.width = `${((index + 1) / markers.length) * 100}%`
          if (count) count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(markers.length).padStart(2, '0')}`
          root.setAttribute('data-active-stage', String(index))
        }

        const update = () => {
          rafId = 0
          const anchor = window.innerHeight * 0.72
          let next = 0
          for (let i = 0; i < markers.length; i++) {
            if (markers[i].getBoundingClientRect().top <= anchor) next = i
            else break
          }
          setActive(next)
        }

        const onScroll = () => {
          if (!rafId) rafId = window.requestAnimationFrame(update)
        }

        setActive(0)
        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        onScroll()

        cleanupMobile = () => {
          window.removeEventListener('scroll', onScroll)
          window.removeEventListener('resize', onScroll)
          if (rafId) window.cancelAnimationFrame(rafId)
        }
      }
    }, root)

    scheduleScrollTriggerRefresh()

    return () => {
      cleanupMobile?.()
      context.revert()
    }
  }, [lifecycleRef, lifecycleKey])
}
