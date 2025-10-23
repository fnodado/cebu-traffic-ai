import { Github, Linkedin, Mail } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-blue-600"></div>
            <span className="text-lg font-bold text-slate-900">Cebu Traffic AI</span>
          </div>
          <p className="text-sm text-slate-600">
            AI-powered traffic prediction for Cebu City using advanced machine learning models.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              © {currentYear} Cebu Traffic AI. All rights reserved. - Developed by Francis Dahryl Nodado – MIT Research
              2025
            </p>
            <div className="flex items-center gap-6">
              {/* Connect Icons */}
              <div className="flex gap-3">
                <a
                  href="mailto:contact@cebutrafficai.com"
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200"
                  aria-label="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200"
                  aria-label="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
              {/* Privacy Links */}
              <div className="flex gap-6">
                <a href="#" className="text-sm text-slate-600 hover:text-slate-900">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-slate-600 hover:text-slate-900">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
