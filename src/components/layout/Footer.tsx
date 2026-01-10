import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface-subtle">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="VRS Translink" className="h-12 w-auto" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Reliable Rides, Every Time. Top Employee Transportation Services in India.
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
                contact-vrs@gmail.com
              </li>
              <li className="text-sm text-muted-foreground">
                +91 9763123345
              </li>
              <li className="text-sm text-muted-foreground">
                Thite Nagar, Kharadi, Pune - 411014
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
