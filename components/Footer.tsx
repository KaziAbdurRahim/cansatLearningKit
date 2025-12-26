import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content border-t border-base-300 p-10">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">🛰️ CanSat Training Kit</h3>
            <p className="text-gray-400">
              Master CanSat technology with our comprehensive learning platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="link link-hover">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/courses" className="link link-hover">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/login" className="link link-hover">
                  Login
                </Link>
              </li>
              <li>
                <Link href="/register" className="link link-hover">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-bold text-lg mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="link link-hover">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="link link-hover">
                  Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="link link-hover">
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="link link-hover">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-2">
              <li>
                <a href="mailto:support@cansattraining.com" className="link link-hover">
                  support@cansattraining.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="link link-hover">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex gap-4 mt-4">
                <a href="#" className="text-2xl hover:text-primary transition-colors">
                  📘
                </a>
                <a href="#" className="text-2xl hover:text-primary transition-colors">
                  🐦
                </a>
                <a href="#" className="text-2xl hover:text-primary transition-colors">
                  💼
                </a>
                <a href="#" className="text-2xl hover:text-primary transition-colors">
                  📷
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider"></div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full">
          <p className="text-gray-400">
            © {new Date().getFullYear()} CanSat Training Kit. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="link link-hover text-sm">
              Privacy Policy
            </a>
            <a href="#" className="link link-hover text-sm">
              Terms of Service
            </a>
            <a href="#" className="link link-hover text-sm">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

