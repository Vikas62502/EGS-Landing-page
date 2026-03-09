import './App.css'

function App() {
  return (
    <div className="egs-page">
      <header className="egs-header">
        <div className="egs-container egs-nav">
          <div className="egs-brand">
            <img
              src="/logo.jpg"
              alt="Emperor Global Solution logo"
              className="egs-brand-logo"
            />
            <div className="egs-brand-text">
              <span className="egs-brand-title">Emperor Global Solution</span>
              <span className="egs-brand-subtitle">FASTag Registration Partner</span>
            </div>
          </div>
          <nav className="egs-nav-links">
            <a href="#benefits">Benefits</a>
            <a href="#how-it-works">How it works</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
            <a href="#register" className="egs-nav-cta">
              Register now
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section id="register" className="egs-hero">
          <div className="egs-container egs-hero-grid">
            <div className="egs-hero-copy">
              <p className="egs-pill">FASTag made simple</p>
              <h1>
                Get your FASTag
                <span> in minutes</span>
              </h1>
              <p className="egs-hero-subtitle">
                Skip the toll queues with a hassle‑free FASTag registration experience.
                Emperor Global Solution helps you activate, recharge and manage your FASTag
                with end‑to‑end support.
              </p>
              <ul className="egs-hero-highlights">
                <li>No branch visit required</li>
                <li>Secure KYC &amp; instant verification*</li>
                <li>PAN‑India toll plaza acceptance</li>
              </ul>
              <div className="egs-hero-meta">
                <span className="egs-badge">Trusted by 10,000+ vehicle owners</span>
                <span className="egs-meta-note">*Subject to partner bank approval</span>
              </div>
            </div>

            <div className="egs-hero-form-card">
              <div className="egs-form-header">
                <h2>Start your FASTag registration</h2>
                <p>Share your basic details and we will guide you through KYC and activation.</p>
              </div>
              <form
                className="egs-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  alert('Thank you! Our team will contact you shortly about your FASTag registration.')
                }}
              >
                <div className="egs-form-row">
                  <div className="egs-form-field">
                    <label htmlFor="fullName">Full name</label>
                    <input id="fullName" name="fullName" type="text" required placeholder="Enter your full name" />
                  </div>
                </div>

                <div className="egs-form-row">
                  <div className="egs-form-field">
                    <label htmlFor="mobile">Mobile number</label>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      pattern="[0-9]{10}"
                      required
                      placeholder="10‑digit mobile number"
                    />
                  </div>
                  <div className="egs-form-field">
                    <label htmlFor="email">Email (optional)</label>
                    <input id="email" name="email" type="email" placeholder="you@example.com" />
                  </div>
                </div>

                <div className="egs-form-row">
                  <div className="egs-form-field">
                    <label htmlFor="vehicleNumber">Vehicle number</label>
                    <input
                      id="vehicleNumber"
                      name="vehicleNumber"
                      type="text"
                      required
                      placeholder="e.g. KA01AB1234"
                    />
                  </div>
                  <div className="egs-form-field">
                    <label htmlFor="vehicleType">Vehicle type</label>
                    <select id="vehicleType" name="vehicleType" required defaultValue="">
                      <option value="" disabled>
                        Select type
                      </option>
                      <option value="car">Car / Jeep / Van</option>
                      <option value="lcv">Light Commercial Vehicle</option>
                      <option value="bus">Bus</option>
                      <option value="truck">Truck</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="egs-form-row">
                  <div className="egs-form-field">
                    <label htmlFor="city">City</label>
                    <input id="city" name="city" type="text" required placeholder="Your city" />
                  </div>
                  <div className="egs-form-field">
                    <label htmlFor="state">State</label>
                    <input id="state" name="state" type="text" required placeholder="Your state" />
                  </div>
                </div>

                <div className="egs-form-disclaimer">
                  By submitting this form, you agree to be contacted by Emperor Global Solution or our
                  FASTag issuing partners over call, SMS, WhatsApp or email.
                </div>

                <button type="submit" className="egs-primary-btn">
                  Get FASTag now
                </button>
                <p className="egs-security-note">Your data is encrypted and kept strictly confidential.</p>
              </form>
            </div>
          </div>
        </section>

        <section id="benefits" className="egs-section">
          <div className="egs-container">
            <header className="egs-section-header">
              <p className="egs-section-kicker">Why choose us</p>
              <h2>Everything you need for a smooth FASTag journey</h2>
              <p>
                From application to activation and ongoing support, Emperor Global Solution takes care of
                every step so you can simply drive.
              </p>
            </header>
            <div className="egs-grid-3">
              <div className="egs-feature-card">
                <h3>Quick digital onboarding</h3>
                <p>
                  Submit your details online and complete KYC with minimal documentation. No need to stand
                  in long bank queues.
                </p>
              </div>
              <div className="egs-feature-card">
                <h3>Doorstep assistance</h3>
                <p>
                  Get guidance on documents, vehicle category, and tag activation from our dedicated support
                  team.
                </p>
              </div>
              <div className="egs-feature-card">
                <h3>Smart recharge reminders</h3>
                <p>
                  Stay notified about low balance and recharge options so your FASTag is always ready at
                  toll plazas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="egs-section egs-section-alt">
          <div className="egs-container">
            <header className="egs-section-header">
              <p className="egs-section-kicker">How it works</p>
              <h2>Three simple steps to get your FASTag</h2>
            </header>
            <ol className="egs-steps">
              <li className="egs-step">
                <span className="egs-step-number">1</span>
                <div className="egs-step-content">
                  <h3>Share your details</h3>
                  <p>
                    Fill the registration form with your contact and vehicle information so we can start the
                    process.
                  </p>
                </div>
              </li>
              <li className="egs-step">
                <span className="egs-step-number">2</span>
                <div className="egs-step-content">
                  <h3>Complete KYC &amp; payment</h3>
                  <p>
                    Our team helps you complete KYC as per RBI guidelines and share payment options from
                    partner banks.
                  </p>
                </div>
              </li>
              <li className="egs-step">
                <span className="egs-step-number">3</span>
                <div className="egs-step-content">
                  <h3>Receive &amp; activate FASTag</h3>
                  <p>
                    FASTag is delivered and activated for your vehicle. Stick it on your windshield and enjoy
                    seamless toll payments.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        <section className="egs-section">
          <div className="egs-container egs-stats-grid">
            <div>
              <h2>Built for Indian highways</h2>
              <p>
                Emperor Global Solution partners with leading banks and payment providers to bring you a
                reliable FASTag experience across national and state highways.
              </p>
            </div>
            <div className="egs-stats">
              <div className="egs-stat-item">
                <span className="egs-stat-value">10K+</span>
                <span className="egs-stat-label">FASTags processed</span>
              </div>
              <div className="egs-stat-item">
                <span className="egs-stat-value">95%</span>
                <span className="egs-stat-label">Applications approved</span>
              </div>
              <div className="egs-stat-item">
                <span className="egs-stat-value">24x7</span>
                <span className="egs-stat-label">Customer support</span>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="egs-section egs-section-alt">
          <div className="egs-container">
            <header className="egs-section-header">
              <p className="egs-section-kicker">FAQs</p>
              <h2>Frequently asked questions</h2>
            </header>
            <div className="egs-faq-grid">
              <div className="egs-faq-item">
                <h3>What documents are required for FASTag?</h3>
                <p>
                  You generally need your vehicle RC, KYC documents (PAN, Aadhaar, etc.) and a passport size
                  photograph. Requirements may vary slightly by issuing bank.
                </p>
              </div>
              <div className="egs-faq-item">
                <h3>How long does activation take?</h3>
                <p>
                  In most cases, FASTag is activated within a few hours of successful KYC and payment. For
                  some banks it may take up to 24 hours.
                </p>
              </div>
              <div className="egs-faq-item">
                <h3>Can I link multiple vehicles to one FASTag?</h3>
                <p>
                  No, each FASTag is issued for a specific vehicle and registration number. You will need
                  separate tags for each vehicle.
                </p>
              </div>
              <div className="egs-faq-item">
                <h3>Is Emperor Global Solution a bank?</h3>
                <p>
                  No, we are a service and distribution partner that works with authorised FASTag issuing
                  banks and payment providers.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="egs-section egs-cta-section">
          <div className="egs-container egs-cta-inner">
            <div>
              <h2>Ready to get your FASTag?</h2>
              <p>
                Share your details and our team will guide you step‑by‑step. FASTag support for individual
                owners, fleet operators and transport businesses.
              </p>
              <p className="egs-contact-details">
                <strong>Organization:</strong> Emperor Global Solution
                <br />
                <strong>Contact person:</strong> Yeshraj Parashar
                <br />
                <strong>Address:</strong> Emperor Global Solution, Ground Floor, 3-E-2, ph-IV, K.G.R, Kishangarh,
                Rajasthan, India 305802
                <br />
                <strong>Telephone:</strong>{' '}
                <a href="tel:+918619913400">+91.8619913400</a>
                <br />
                <strong>Email:</strong>{' '}
                <a href="mailto:madhuramhotelcityheart@gmail.com">madhuramhotelcityheart@gmail.com</a>
              </p>
            </div>
            <a href="#register" className="egs-primary-btn egs-primary-btn-light">
              Start registration
            </a>
          </div>
        </section>
      </main>

      <footer className="egs-footer">
        <div className="egs-container egs-footer-inner">
          <span>© {new Date().getFullYear()} Emperor Global Solution. All rights reserved.</span>
          <span className="egs-footer-note">
            FASTag is issued by partner banks / authorised entities. Terms &amp; conditions apply. Tel:{' '}
            +91.8619913400 · Email: madhuramhotelcityheart@gmail.com
          </span>
        </div>
      </footer>
    </div>
  )
}

export default App
