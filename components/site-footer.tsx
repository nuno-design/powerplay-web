import { FooterBrand } from './footer-brand';

const footerGroups = [
  {
    title: 'Offerings',
    links: [
      ['Pre-Construction', 'https://getpowerplay.ai/blogpages/pre-construction'],
      ['Progress & Quality', 'https://getpowerplay.ai/blogpages/progress-tracking'],
      ['Material', 'https://getpowerplay.ai/blogpages/material-management'],
      ['Labour', 'https://getpowerplay.ai/blogpages/labour-management'],
      ['Client', 'https://getpowerplay.ai/blogpages/client-management'],
      ['Finance', 'https://getpowerplay.ai/blogpages/cashflow-management'],
      ['Credit', 'https://getpowerplay.ai/credit'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['Blogs', 'https://www.getpowerplay.in/resources/blog/'],
      ['Case Studies', 'https://www.getpowerplay.in/resources/case-studies/'],
      ['In News', 'https://www.getpowerplay.in/resources/powerplay-in-news/'],
      ['Testimonials', 'https://www.getpowerplay.in/testimonials/'],
      ['Templates', 'https://www.getpowerplay.in/templates/'],
    ],
  },
  {
    title: 'View by team',
    links: [
      ['Owner / CXO', 'https://www.getpowerplay.in/owner/'],
      ['Project Manager', 'https://www.getpowerplay.in/project-manager/'],
      ['Site Team', 'https://www.getpowerplay.in/site-engineer/'],
      ['Subcontractor', 'https://getpowerplay.ai/blogpages/subcontractor-management'],
      ['General contractor', 'https://www.getpowerplay.in/general-contractors/'],
    ],
  },
  {
    title: 'Download',
    links: [
      ['Download for Android', 'https://play.google.com/store/apps/details?id=in.powerplay.android.fieldapp'],
      ['Download for iOS', 'https://apps.apple.com/in/app/powerplay-manage-projects/id1552606148'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['Team', 'https://www.getpowerplay.in/our-team/'],
      ['Our Story', 'https://www.getpowerplay.in/our-story/'],
      ['Career', 'https://career.getpowerplay.in/'],
      ['Contact Us', 'https://www.getpowerplay.in/contact/'],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer" id="footer">
      <nav className="footer-links" aria-label="Footer navigation">
        {footerGroups.map(group => (
          <div className="footer-group" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map(([label, href]) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <FooterBrand />
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Powerplay</span>
        <nav className="footer-socials" aria-label="Powerplay social media">
          <a href="https://www.linkedin.com/company/getpowerplay/" aria-label="Powerplay on LinkedIn" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h3v12H4zM11 21V9h3v1.6c.8-1.2 1.8-1.9 3.4-1.9 2.7 0 3.6 1.8 3.6 4.6V21h-3v-6.9c0-1.6-.5-2.4-1.8-2.4-1.4 0-2.2 1-2.2 2.6V21h-3Z"/><circle cx="5.5" cy="4.5" r="1.5"/></svg>
          </a>
          <a href="https://www.instagram.com/powerplay_app/" aria-label="Powerplay on Instagram" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>
          </a>
          <a href="https://www.facebook.com/getpowerplay/" aria-label="Powerplay on Facebook" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-4H14V7c0-1.1.5-2 2-2h2V2h-3c-3 0-5 2-5 5v2H7v4h3v8"/></svg>
          </a>
          <a href="https://twitter.com/Powerplay_app" aria-label="Powerplay on X" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 3 12 18h4L8 3H4Zm0 18 6.5-7.5M20 3l-6.5 7.5"/></svg>
          </a>
        </nav>
        <div className="footer-legal">
          <a href="https://www.getpowerplay.in/privacy/">Privacy</a>
          <a href="https://www.getpowerplay.in/terms-of-use/">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
