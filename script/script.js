// ===== DOM REFS =====
const flex_1_home = document.querySelector('#flex_1_home')
const item_1 = document.querySelector('.item_1')
const item_2 = document.querySelector('.item_2')
const text_home = document.querySelector('#text_home')
const link_social = document.querySelector('.link_social')
const mainHeader = document.querySelector('#main_header')
const hamburger = document.getElementById('hamburger')
const navLinks = document.getElementById('nav_links')
const scrollTopBtn = document.getElementById('scroll_top')
const loadingScreen = document.getElementById('loading_screen')

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.classList.add('hidden')
            setTimeout(() => { loadingScreen.style.display = 'none' }, 500)
        }
    }, 700)
})

// ===== PARTICLE CANVAS =====
const canvas = document.getElementById('particle_canvas')
if (canvas) {
    const ctx = canvas.getContext('2d')

    function resizeCanvas() {
        canvas.width = window.innerWidth
        canvas.height = document.getElementById('home_section').offsetHeight
    }
    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    const PARTICLE_COUNT = 90
    const particles = []

    class Particle {
        constructor() { this.reset() }

        reset() {
            this.x = Math.random() * canvas.width
            this.y = Math.random() * canvas.height
            this.r = Math.random() * 1.8 + 0.4
            this.alpha = Math.random() * 0.6 + 0.1
            this.vx = (Math.random() - 0.5) * 0.35
            this.vy = (Math.random() - 0.5) * 0.35
        }

        update() {
            this.x += this.vx
            this.y += this.vy
            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset()
            }
        }

        draw() {
            ctx.beginPath()
            ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(87, 184, 255, ${this.alpha})`
            ctx.fill()
        }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle())
    }

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x
                const dy = particles[i].y - particles[j].y
                const dist = Math.sqrt(dx * dx + dy * dy)
                if (dist < 110) {
                    ctx.beginPath()
                    ctx.moveTo(particles[i].x, particles[i].y)
                    ctx.lineTo(particles[j].x, particles[j].y)
                    ctx.strokeStyle = `rgba(87, 184, 255, ${0.12 * (1 - dist / 110)})`
                    ctx.lineWidth = 0.6
                    ctx.stroke()
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        particles.forEach(p => { p.update(); p.draw() })
        drawLines()
        requestAnimationFrame(animateParticles)
    }
    animateParticles()
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    if (mainHeader) {
        mainHeader.classList.toggle('scrolled', window.scrollY > 30)
    }
    if (scrollTopBtn) {
        scrollTopBtn.classList.toggle('visible', window.scrollY > 300)
    }
})

// ===== HAMBURGER MENU =====
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open')
        navLinks.classList.toggle('nav_open')
    })

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open')
            navLinks.classList.remove('nav_open')
        })
    })
}

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'))
        if (target) {
            e.preventDefault()
            const offset = 80
            const top = target.getBoundingClientRect().top + window.scrollY - offset
            window.scrollTo({ top, behavior: 'smooth' })
        }
    })
})

// ===== SCROLL TO TOP =====
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    })
}

// ===== INTERSECTION OBSERVER OPTIONS =====
const options = { threshold: [0.3] }
const optionsLow = { threshold: [0.1] }

// ===== HERO ANIMATION =====
function onEntryItem2(elem) {
    elem.forEach(element => {
        if (element.isIntersecting) {
            element.target.style.flex = parseInt(0)
            flex_1_home.style.flex = 10
            item_1.style.display = 'flex'

            setTimeout(() => {
                element.target.style.flex = 4
                flex_1_home.style.flex = 1
                element.target.className = 'active_item_2_img item_2'
            }, 2000)

            setTimeout(() => {
                text_home.style.opacity = 1
                text_home.style.transform = 'translateY(0px)'
            }, 3000)

            setTimeout(() => {
                link_social.style.transform = 'rotate(-90deg) translateY(0px)'
                link_social.style.opacity = 1
            }, 3500)
        }
    })
}

const observerItem2 = new IntersectionObserver(onEntryItem2, { threshold: [0.5] })
if (item_2) observerItem2.observe(item_2)

// ===== STATS COUNTER ANIMATION =====
const statNumbers = document.querySelectorAll('.stat_number')
const statItems = document.querySelectorAll('.stat_item')

function animateCount(el, target, duration = 1800) {
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
        start += step
        if (start >= target) {
            start = target
            clearInterval(timer)
        }
        el.textContent = Math.floor(start).toLocaleString('ru')
    }, 16)
}

const observerStats = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            const el = entry.target
            el.classList.add('visible')
            const numEl = el.querySelector('.stat_number')
            if (numEl) {
                const target = parseInt(numEl.dataset.target)
                setTimeout(() => animateCount(numEl, target), i * 120)
            }
            observerStats.unobserve(el)
        }
    })
}, optionsLow)

statItems.forEach(item => observerStats.observe(item))

// ===== SHOP TEXT ANIMATIONS =====
const fire_shop = document.querySelector('#fire_shop')
const game_title_shop = document.querySelector('#game_title_shop')
const p_shop = document.querySelector('#p_shop')

function makeObserver(el, delay = 0) {
    if (!el) return
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('active'), delay)
                obs.unobserve(entry.target)
            }
        })
    }, options)
    obs.observe(el)
}

makeObserver(fire_shop, 0)
makeObserver(game_title_shop, 150)
makeObserver(p_shop, 300)

// ===== CARD ANIMATIONS =====
const cards = document.querySelectorAll('.card_1')
const observerCards = new IntersectionObserver((entries) => {
    entries.forEach(item => {
        if (item.isIntersecting) {
            setTimeout(() => item.target.classList.add('active'), 200)
            observerCards.unobserve(item.target)
        }
    })
}, options)

cards.forEach(card => observerCards.observe(card))

// ===== PERSON ANIMATION =====
const person = document.querySelector('.person')
if (person) {
    const obverser = new IntersectionObserver((entries) => {
        entries.forEach(item => {
            if (item.isIntersecting) {
                setTimeout(() => item.target.classList.add('active'), 200)
                obverser.unobserve(item.target)
            }
        })
    }, optionsLow)
    obverser.observe(person)
}

// ===== CHARACTER CARD SELECT =====
const charCards = document.querySelectorAll('.char_card')
charCards.forEach(card => {
    card.addEventListener('click', () => {
        charCards.forEach(c => c.classList.remove('active_char'))
        card.classList.add('active_char')
    })
})

// ===== PRICING SECTION ANIMATIONS =====
const pricingEls = document.querySelectorAll('.pricing_sub, .pricing_title, .pricing_desc, .pricing_card')
const observerPricing = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80)
            observerPricing.unobserve(entry.target)
        }
    })
}, optionsLow)

pricingEls.forEach(el => observerPricing.observe(el))

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('.btn1, .btn2, .plan_btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect()
        const ripple = document.createElement('span')
        const size = Math.max(rect.width, rect.height)
        ripple.style.cssText = `
            position:absolute; border-radius:50%; background:rgba(255,255,255,0.3);
            width:${size}px; height:${size}px;
            left:${e.clientX - rect.left - size / 2}px;
            top:${e.clientY - rect.top - size / 2}px;
            transform:scale(0); animation:rippleAnim 0.6s linear; pointer-events:none;
        `
        this.style.position = 'relative'
        this.style.overflow = 'hidden'
        this.appendChild(ripple)
        setTimeout(() => ripple.remove(), 600)
    })
})

// Inject ripple keyframes
const style = document.createElement('style')
style.textContent = `@keyframes rippleAnim { to { transform: scale(2.5); opacity: 0; } }`
document.head.appendChild(style)