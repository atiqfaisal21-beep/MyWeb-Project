const { createApp } = Vue
const { createRouter, createWebHashHistory } = VueRouter

const Home = {
  template: `
  <div class="page">
    <section class="section hero">
      <div class="hero-content">
        <p class="tag">Creative Director</p>
        <h1>Design systems for premium brands.</h1>
        <h2>Hi, I’m Atiq. I craft digital experiences, visual systems, and brand storytelling that stand out online.</h2>

        <div class="hero-meta">
          <div class="meta-card">
            <span>Brand Strategy</span>
            <strong>Visual systems with purpose</strong>
          </div>
          <div class="meta-card">
            <span>Digital Design</span>
            <strong>Interfaces that feel premium</strong>
          </div>
        </div>

        <div class="cta-block">
          <router-link class="button-primary" to="/contact">Start a project</router-link>
        </div>

        <div class="brand-strip">
          <span>Atiqfaisal</span>
          <span>Studio</span>
          <span>Web</span>
          <span>Brand</span>
        </div>
      </div>

      <div class="hero-panel">
        <div class="panel-inner">
          <h3>Featured work</h3>
          <p>Visual systems engineered for clarity, style, and growth.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="section-grid">
        <div>
          <p class="tag">Recent work</p>
          <h2 class="page-title">A sleek, modern portfolio made for storytellers.</h2>
          <p>The homepage reflects the image reference with a bold hero, strong typography, and polished details.</p>
          <div class="cta-block">
            <router-link class="button-primary" to="/about">View the story</router-link>
          </div>
        </div>
        <div class="gallery-grid">
          <div class="gallery-item" style="background-image: url('https://images.unsplash.com/photo-1519337265831-281ec6cc8514?auto=format&fit=crop&w=900&q=80');"></div>
          <div class="gallery-item" style="background-image: url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80');"></div>
          <div class="gallery-item" style="background-image: url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80');"></div>
        </div>
      </div>
    </section>

    <section class="section">
      <p class="tag">Services</p>
      <h2 class="page-title">What I can help you with</h2>
      <div class="services-grid">
        <article class="service-card">
          <span class="tag">Identity</span>
          <h3>Brand Systems</h3>
          <p>Custom visual direction, logo systems, and brand guidelines that feel premium.</p>
        </article>
        <article class="service-card">
          <span class="tag">Product</span>
          <h3>Interface Design</h3>
          <p>Designing user experiences that are elegant, intuitive, and conversion-led.</p>
        </article>
        <article class="service-card">
          <span class="tag">Creative</span>
          <h3>Campaign Direction</h3>
          <p>From concepts to execution, I support campaigns with a consistent brand voice.</p>
        </article>
      </div>
    </section>
  </div>
` }

const Booking = {
  template: `
  <div class="page">
    <section class="section">
      <p class="tag">Book a Session</p>
      <h2 class="page-title">Reserve your creative consultation</h2>
      <div class="section-grid">
        <div>
          <p>Tell me about your project and the goals you want to reach. I’ll create a strategy that supports your next phase.</p>
          <div class="brand-strip" style="margin-top: 32px;">
            <span>Fast response</span>
            <span>Premium work</span>
            <span>Flexible pricing</span>
          </div>
        </div>
        <div class="form-card">
          <form class="input-group">
            <input type="text" placeholder="Full name">
            <input type="email" placeholder="Email address">
            <input type="date" placeholder="Preferred date">
            <textarea placeholder="Tell me about your project"></textarea>
            <button class="button-primary">Book Now</button>
          </form>
        </div>
      </div>
    </section>
  </div>
` }

const About = {
  template: `
  <div class="page">
    <section class="section">
      <p class="tag">About</p>
      <h2 class="page-title">Design with clarity, craft, and direction.</h2>
      <div class="about-grid">
        <div>
          <p>I help brands build meaningful visual systems. From identity to campaigns, the work is designed to scale across touchpoints and make every interaction feel intentional.</p>
        </div>
        <div>
          <article class="service-card">
            <span class="tag">What I do</span>
            <h3>Brand Strategy</h3>
            <p>Developing a creative foundation that guides your story and brings consistency across every brand touchpoint.</p>
          </article>
          <article class="service-card" style="margin-top: 20px;">
            <span class="tag">How I work</span>
            <h3>Design Systems</h3>
            <p>Creating cohesive systems that help teams move faster while keeping the brand experience polished and reliable.</p>
          </article>
        </div>
      </div>
    </section>
  </div>
` }

const Contact = {
  template: `
  <div class="page">
    <section class="section">
      <p class="tag">Contact</p>
      <h2 class="page-title">Let’s bring your brand to life.</h2>
      <div class="section-grid">
        <div>
          <p>Ready to make something amazing together? Whether you're starting fresh or evolving your brand, I’m here to help.</p>
          <div class="brand-strip" style="margin-top: 32px;">
            <span>Brand strategy</span>
            <span>Creative direction</span>
            <span>Visual systems</span>
          </div>
        </div>
        <div class="aside-card">
          <p><strong>Email</strong><br>hello@atiqfaisal.com</p>
          <p style="margin-top: 24px;"><strong>Location</strong><br>Remote / Worldwide</p>
        </div>
      </div>
    </section>
  </div>
` }

const routes = [
  { path: '/', component: Home },
  { path: '/booking', component: Booking },
  { path: '/about', component: About },
  { path: '/contact', component: Contact }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

const App = {
  template: `
    <nav>
      <div class="brand">atiqfaisal</div>
      <div class="nav-links">
        <router-link to="/">Home</router-link>
        <router-link to="/booking">Booking</router-link>
        <router-link to="/about">About</router-link>
        <router-link to="/contact">Contact</router-link>
      </div>
      <router-link class="cta-link" to="/contact">Get in touch</router-link>
    </nav>
    <main>
      <router-view v-slot="{ Component }">
        <transition
          @before-enter="beforeEnter"
          @enter="enter"
          mode="out-in"
        >
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <footer>
      <div>© 2026 atiqfaisal</div>
      <div class="small-text">A modern portfolio experience designed for creative brands.</div>
    </footer>
  `,
  methods: {
    beforeEnter(el) {
      gsap.set(el, { opacity: 0, y: 18 })
    },
    enter(el, done) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', onComplete: done })
    }
  }
}

const app = createApp(App)
app.use(router)
app.mount('#app')
