import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  template: `
    <footer class="footer-container">
        <div class="glass footer-content">
            <div class="footer-grid">
                <!-- Brand Section -->
                <div class="brand-section">
                    <div class="logo-wrapper floating-anim">
                        <span class="logo-text">Target<span class="highlight">Booking</span></span>
                    </div>
                    <p class="brand-desc">{{ 'footer.rights' | translate }}</p>
                    <div class="social-icons">
                        <a href="https://www.linkedin.com/in/ahmed-abou-el-wafa/" target="_blank" class="social-btn linkedin" title="LinkedIn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                        </a>
                        <a href="https://github.com/AhmedAbouelwafa" target="_blank" class="social-btn github" title="GitHub">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        </a>
                        <a href="https://www.facebook.com/Abouelwafa.eg/" target="_blank" class="social-btn facebook" title="Facebook">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
                        </a>
                        <a href="https://www.youtube.com/@lolnetacademy" target="_blank" class="social-btn youtube" title="YouTube">
                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                        </a>
                         <a href="https://linktr.ee/AhmedAbouelwafa" target="_blank" class="social-btn linktree" title="Linktree">
                           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                        </a>
                    </div>
                </div>

                <!-- Developer Section -->
                <div class="dev-section">
                    <h4>Developer</h4>
                    <div class="dev-profile">
                        <div class="dev-avatar">AA</div>
                        <div class="dev-info">
                            <span class="name">Ahmed Abouelwafa</span>
                            <span class="role">Full Stack Developer</span>
                        </div>
                    </div>
                    <div class="dev-links">
                        <a href="https://www.patreon.com/c/AhmedAbouelwafa" target="_blank" class="dev-link">Become a Patron</a>
                        <a href="https://github.com/AhmedAbouelwafa" target="_blank" class="dev-link">View Portfolio</a>
                    </div>
                </div>

                <!-- Links Section -->
                <div class="links-section">
                    <h4>Quick Links</h4>
                    <ul class="footer-links">
                        <li><a href="#">{{ 'footer.terms' | translate }}</a></li>
                        <li><a href="#">{{ 'footer.privacy' | translate }}</a></li>
                        <li><a href="#">Support</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                 <p>&copy; 2026 TargetBooking. Designed & Developed with ❤️ by Ahmed Abouelwafa.</p>
            </div>
        </div>
    </footer>
  `,
  styles: [`
    .footer-container {
        padding: 4rem 1rem 1rem;
    }
    .footer-content {
        padding: 3rem;
        background: rgba(15, 23, 42, 0.8) !important;
    }
    
    .footer-grid {
        display: grid;
        grid-template-columns: 1.5fr 1fr 1fr;
        gap: 4rem;
        margin-bottom: 3rem;
    }

    /* Brand Animation */
    @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }
    .floating-anim {
        animation: float 3s ease-in-out infinite;
        display: inline-block;
    }
    .logo-text {
        font-size: 2rem;
        font-weight: 800;
        letter-spacing: -0.05em;
        background: linear-gradient(135deg, #fff 0%, #a5b4fc 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }
    .highlight { color: var(--primary); -webkit-text-fill-color: var(--primary); }
    
    .brand-desc {
        color: var(--text-secondary);
        margin: 1.5rem 0;
        line-height: 1.6;
        max-width: 300px;
    }

    /* Social Icons */
    .social-icons {
        display: flex;
        gap: 1rem;
    }
    .social-btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: rgba(255,255,255,0.05);
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid rgba(255,255,255,0.1);
    }
    .social-btn:hover {
        transform: translateY(-5px) scale(1.1);
        color: white;
        box-shadow: 0 10px 20px -5px rgba(0,0,0,0.3);
    }
    .social-btn.linkedin:hover { background: #0077b5; border-color: #0077b5; }
    .social-btn.github:hover { background: #333; border-color: #333; }
    .social-btn.facebook:hover { background: #1877f2; border-color: #1877f2; }
    .social-btn.youtube:hover { background: #ff0000; border-color: #ff0000; }
    .social-btn.linktree:hover { background: #43e660; border-color: #43e660; color: #000; }

    /* Developer Section */
    h4 {
        color: white;
        font-size: 1.1rem;
        margin-bottom: 1.5rem;
        font-weight: 700;
    }
    .dev-profile {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: rgba(255,255,255,0.03);
        border-radius: 1rem;
        border: 1px solid rgba(255,255,255,0.05);
    }
    .dev-avatar {
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, var(--primary), var(--secondary));
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        color: white;
        font-size: 1.2rem;
    }
    .dev-info { display: flex; flex-direction: column; }
    .dev-info .name { color: white; font-weight: 600; }
    .dev-info .role { color: var(--text-muted); font-size: 0.8rem; }
    
    .dev-links { display: flex; flex-direction: column; gap: 0.75rem; }
    .dev-link {
        color: var(--text-secondary);
        text-decoration: none;
        font-size: 0.9rem;
        transition: color 0.2s;
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    .dev-link:hover { color: var(--primary); padding-left: 5px; }

    /* Footer Links */
    .footer-links {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
    }
    .footer-links a {
        color: var(--text-secondary);
        text-decoration: none;
        transition: all 0.2s;
    }
    .footer-links a:hover {
        color: white;
        transform: translateX(5px);
        display: inline-block;
    }

    .footer-bottom {
        padding-top: 2rem;
        border-top: 1px solid rgba(255,255,255,0.05);
        text-align: center;
    }
    .footer-bottom p {
        color: var(--text-muted);
        font-size: 0.85rem;
    }

    @media (max-width: 900px) {
        .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
        }
    }
    
    /* Light Mode */
    :host-context(.light-mode) .footer-content {
        background: rgba(255, 255, 255, 0.9) !important;
    }
    :host-context(.light-mode) .logo-text {
        background: linear-gradient(135deg, #1e293b 0%, #4f46e5 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }
    :host-context(.light-mode) h4,
    :host-context(.light-mode) .dev-info .name {
        color: #1e293b;
    }
    :host-context(.light-mode) .social-btn {
        background: rgba(0,0,0,0.05);
        border-color: rgba(0,0,0,0.1);
        color: #64748b;
    }
    :host-context(.light-mode) .dev-profile {
        background: rgba(0,0,0,0.03);
        border-color: rgba(0,0,0,0.05);
    }
  `]
})
export class FooterComponent {}
