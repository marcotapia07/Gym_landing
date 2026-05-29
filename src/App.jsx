import './App.css';

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentColor": "#ff9f0a",
  "hotAccent": "#ffd23f",
  "cardGlow": 1,
  "sectionDensity": 1
}/*EDITMODE-END*/;

function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Titan Fitness inicio">
          <span className="brand-mark">TF</span>
          <strong>Titan Fitness</strong>
        </a>

        <nav className="nav-links" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#servicios">Servicios</a>
          <a href="#planes">Planes</a>
          <a href="#testimonios">Testimonios</a>
        </nav>

        <button className="nav-cta" type="button">Pruébalo Gratis</button>
      </header>

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <p className="eyebrow">ENTRENAMIENTO FUNCIONAL · FUERZA · RENDIMIENTO</p>
            <h1>Despierta tu Fuerza. Domina tus Metas.</h1>
            <p className="hero-subtitle">
              Titan Fitness combina energía, disciplina y diseño premium para ayudarte a entrenar con
              intención, foco y resultados reales en un espacio creado para rendir al máximo.
            </p>

            <div className="hero-actions">
              <button className="btn btn-primary" type="button">Empezar Hoy</button>
              <button className="btn btn-secondary" type="button">Ver Horarios</button>
            </div>

            <div className="hero-stats" aria-label="Indicadores destacados">
              <div className="stat-pill">
                <strong>+18</strong>
                <span>zonas de entrenamiento</span>
              </div>
              <div className="stat-pill">
                <strong>24/7</strong>
                <span>acceso para miembros</span>
              </div>
              <div className="stat-pill">
                <strong>Elite</strong>
                <span>coaches y seguimiento</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="training-card">
              <div className="training-card__backdrop" />
              <div className="plate plate-one" />
              <div className="plate plate-two" />

              <div className="athlete-silhouette">
                <span className="head" />
                <span className="torso" />
                <span className="arm arm-left" />
                <span className="arm arm-right" />
                <span className="leg leg-left" />
                <span className="leg leg-right" />
                <span className="barbell" />
              </div>

              <div className="training-card__metric training-card__metric--top">HIIT · Fuerza · Cardio</div>
              <div className="visual-caption">
                <span>Entrena con intensidad, estructura y una atmósfera premium diseñada para superarte.</span>
                <strong>Clases en vivo · Coach premium</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="section-heading">
            <p className="section-kicker">BENEFICIOS TITAN</p>
            <h2>Por qué elegir Titan Fitness</h2>
          </div>

          <div className="grid grid-4">
            <article className="card benefit-card">
              <div className="icon icon-bolt" aria-hidden="true" />
              <h3>Zona de Fuerza y Cardio</h3>
              <p>Maquinaria de última generación, racks de potencia y estaciones de cardio pensadas para rendimiento continuo.</p>
            </article>

            <article className="card benefit-card">
              <div className="icon icon-orbit" aria-hidden="true" />
              <h3>Clases Grupales</h3>
              <p>Crossfit, boxeo, spinning y yoga en sesiones guiadas para sostener motivación, técnica y progresión.</p>
            </article>

            <article className="card benefit-card">
              <div className="icon icon-core" aria-hidden="true" />
              <h3>Coaching Personalizado</h3>
              <p>Planes a tu medida con seguimiento real para acelerar resultados y adaptar tu entrenamiento a cada etapa.</p>
            </article>

            <article className="card benefit-card">
              <div className="icon icon-shield" aria-hidden="true" />
              <h3>Acceso 24/7</h3>
              <p>Entrena a la hora que quieras con ingreso flexible y una experiencia premium que se adapta a tu ritmo.</p>
            </article>
          </div>
        </section>

        <section className="section pricing-section" id="planes">
          <div className="section-heading">
            <p className="section-kicker">PLANES Y TARIFAS</p>
            <h2>Encuentra tu Plan Ideal</h2>
          </div>

          <div className="grid grid-3 pricing-grid">
            <article className="card pricing-card">
              <h3>Plan Básico</h3>
              <div className="price">$24<span>/mes</span></div>
              <p>Acceso a gimnasio y vestuarios con una membresía accesible para empezar fuerte.</p>
              <ul>
                <li>Acceso libre a sala de entrenamiento</li>
                <li>Vestuarios completos</li>
                <li>Horario amplio entre semana</li>
              </ul>
              <button className="btn btn-secondary" type="button">Elegir Plan</button>
            </article>

            <article className="card pricing-card featured">
              <div className="badge">Popular</div>
              <h3>Plan Contendiente</h3>
              <div className="price">$49<span>/mes</span></div>
              <p>Acceso total, clases grupales y una evaluación mensual para mantener el progreso medido.</p>
              <ul>
                <li>Acceso total al gimnasio</li>
                <li>Clases grupales ilimitadas</li>
                <li>1 evaluación física mensual</li>
              </ul>
              <button className="btn btn-primary" type="button">Elegir Plan</button>
            </article>

            <article className="card pricing-card">
              <h3>Plan VIP</h3>
              <div className="price">$89<span>/mes</span></div>
              <p>Todo lo anterior con una experiencia elevada que suma coach personal, nutrición y recuperación.</p>
              <ul>
                <li>Coach personal dedicado</li>
                <li>Plan de nutrición</li>
                <li>Acceso a spa y recuperación</li>
              </ul>
              <button className="btn btn-secondary" type="button">Elegir Plan</button>
            </article>
          </div>
        </section>

        <section className="section testimonials-section" id="testimonios">
          <div className="section-heading">
            <p className="section-kicker">RESULTADOS REALES</p>
            <h2>Historias de Éxito</h2>
          </div>

          <div className="grid grid-3 testimonials-grid">
            <article className="card testimonial-card">
              <div className="testimonial-head">
                <div className="avatar avatar-amber" aria-hidden="true">LM</div>
                <div>
                  <h3>Laura Méndez</h3>
                  <div className="stars" aria-label="5 de 5 estrellas">★★★★★</div>
                </div>
              </div>
              <p>“Recuperé disciplina y bajé 9 kilos sin perder fuerza. Titan me devolvió confianza.”</p>
            </article>

            <article className="card testimonial-card testimonial-card--featured">
              <div className="testimonial-head">
                <div className="avatar avatar-fire" aria-hidden="true">DR</div>
                <div>
                  <h3>Diego Ramos</h3>
                  <div className="stars" aria-label="5 de 5 estrellas">★★★★★</div>
                </div>
              </div>
              <p>“El plan Contendiente cambió mi constancia. Hoy entreno con estructura y resultados visibles.”</p>
            </article>

            <article className="card testimonial-card">
              <div className="testimonial-head">
                <div className="avatar avatar-gold" aria-hidden="true">CV</div>
                <div>
                  <h3>Camila Vargas</h3>
                  <div className="stars" aria-label="5 de 5 estrellas">★★★★★</div>
                </div>
              </div>
              <p>“Con coaching y nutrición logré definir mi cuerpo sin sentir que entrenaba sola.”</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-column footer-brand">
            <a className="brand footer-logo" href="#inicio" aria-label="Titan Fitness inicio">
              <span className="brand-mark">TF</span>
              <strong>Titan Fitness</strong>
            </a>
            <p>Rendimiento, disciplina y energía premium para transformar tu entrenamiento diario.</p>
            <div className="social-links" aria-label="Redes sociales">
              <button type="button">Instagram</button>
              <button type="button">TikTok</button>
              <button type="button">YouTube</button>
            </div>
          </div>

          <div className="footer-column">
            <h3>Horarios</h3>
            <ul className="footer-list">
              <li>Lunes a Viernes · 5:00 AM – 11:00 PM</li>
              <li>Sábados · 6:00 AM – 9:00 PM</li>
              <li>Domingos · 7:00 AM – 4:00 PM</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Navegación</h3>
            <ul className="footer-list">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#servicios">Servicios</a></li>
              <li><a href="#planes">Planes</a></li>
              <li><a href="#testimonios">Testimonios</a></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contacto rápido</h3>
            <ul className="footer-list">
              <li>Av. Central 245, Miraflores</li>
              <li>+51 987 654 321</li>
              <li>hola@titanfitness.pe</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">© 2026 Titan Fitness. Todos los derechos reservados.</div>
      </footer>
    </div>
  );
}

export default App;
