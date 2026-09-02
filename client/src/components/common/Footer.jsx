import { ShieldCheck } from 'lucide-react';
import './Footer.css';

const linkGroups = [
  {
    title: 'Product',
    links: ['Accounts', 'Cards', 'Payments', 'Savings goals'],
  },
  {
    title: 'Company',
    links: ['About us', 'Careers', 'Press', 'Blog'],
  },
  {
    title: 'Support',
    links: ['Help center', 'Contact us', 'Security', 'Status'],
  },
  {
    title: 'Legal',
    links: ['Privacy policy', 'Terms of service', 'Grievance redressal'],
  },
];

/* Plain inline SVGs for the socials — avoids depending on whichever icon
   names happen to be exported by the installed lucide-react version. */
const socials = [
  {
    label: 'Twitter',
    path: 'M22 5.9c-.7.3-1.5.5-2.3.7.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.7 11.7 0 0 1 3.4 4.6a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5v.1a4.1 4.1 0 0 0 3.3 4 4.2 4.2 0 0 1-1.9.1 4.1 4.1 0 0 0 3.8 2.9A8.3 8.3 0 0 1 2 18.4a11.6 11.6 0 0 0 6.3 1.8c7.5 0 11.7-6.2 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z',
  },
  {
    label: 'LinkedIn',
    path: 'M6.94 8.5H3.56V20h3.38V8.5zM5.25 3a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.45 20h-3.37v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V20H9.68V8.5h3.24v1.57h.05c.45-.86 1.56-1.77 3.2-1.77 3.43 0 4.06 2.26 4.06 5.2V20z',
  },
  {
    label: 'Instagram',
    path: 'M12 8.3a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4zM12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm4.9-3.9a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8zM16.5 3H7.5A4.5 4.5 0 0 0 3 7.5v9A4.5 4.5 0 0 0 7.5 21h9a4.5 4.5 0 0 0 4.5-4.5v-9A4.5 4.5 0 0 0 16.5 3zm2.8 13.5a2.8 2.8 0 0 1-2.8 2.8h-9a2.8 2.8 0 0 1-2.8-2.8v-9a2.8 2.8 0 0 1 2.8-2.8h9a2.8 2.8 0 0 1 2.8 2.8v9z',
  },
];

const Footer = () => (
  <footer className="app-footer">
    <div className="footer-inner">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-mark">N</span>
            <span className="footer-logo-name">NexaBank</span>
          </div>
          <p className="footer-tagline">Banking that moves at your speed.</p>
          <div className="footer-socials">
            {socials.map(s => (
              <a href="#" aria-label={s.label} className="glow-hover" key={s.label}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-links">
          {linkGroups.map(group => (
            <div className="footer-col" key={group.title}>
              <h4>{group.title}</h4>
              <ul>
                {group.links.map(link => (
                  <li key={link}><a href="#">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-divider" />

      <div className="footer-bottom">
        <p className="footer-copy">© {new Date().getFullYear()} NexaBank. All rights reserved.</p>
        <div className="footer-insured">
          <ShieldCheck size={14} />
          <span>Deposits insured up to ₹5,00,000 by DICGC</span>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;