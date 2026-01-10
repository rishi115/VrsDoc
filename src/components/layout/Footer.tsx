import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface-subtle">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">VRS</span>
              </div>
              <span className="text-lg font-semibold text-foreground">Translink</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Complete transportation management solution for modern enterprises.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Documentation</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/getting-started" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Getting Started
                </Link>
              </li>
              <li>
                <Link to="/panels/company" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Company Panel
                </Link>
              </li>
              <li>
                <Link to="/panels/driver" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Driver Panel
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/releases" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Release Notes
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Contact</h4>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">
                support@vrstranslink.com
              </li>
              <li className="text-sm text-muted-foreground">
                +1 (555) 123-4567
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} VRS Translink. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
