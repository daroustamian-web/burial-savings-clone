import Image from 'next/image'
import { Inter, Raleway } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
const raleway = Raleway({ subsets: ['latin'] })

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className={`${raleway.className} text-2xl font-bold text-primary-800`}>
                Burial Savings
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-secondary-600 hover:text-primary-600 transition-colors">Home</a>
              <a href="#about" className="text-secondary-600 hover:text-primary-600 transition-colors">About Us</a>
              <a href="#insurance" className="text-secondary-600 hover:text-primary-600 transition-colors">Burial Insurance</a>
              <a href="#blog" className="text-secondary-600 hover:text-primary-600 transition-colors">Blog</a>
              <a href="#contact" className="text-secondary-600 hover:text-primary-600 transition-colors">Contact Us</a>
            </nav>
            <div className="flex items-center space-x-4">
              <span className="text-secondary-600">(647) 709-5026</span>
              <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                Get Free Quotes
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className={`${raleway.className} text-5xl font-bold text-primary-800 mb-6`}>
              Your perfect final expense plan uncovered in minutes.
            </h2>
            <p className={`${inter.className} text-xl text-secondary-600 mb-8 max-w-3xl mx-auto`}>
              Burial Savings offers thoughtfully designed burial insurance savings plans and funeral expense planning tools to help individuals and families secure affordable burial coverage and reliable end-of-life financial planning.
            </p>
            <button className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors">
              Get Free Quotes
            </button>
          </div>
        </div>
      </section>

      {/* Featured In Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className={`${raleway.className} text-2xl font-semibold text-secondary-700 mb-4`}>
              Featured In
            </h3>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              <div className="text-secondary-400 font-semibold">Fortune</div>
              <div className="text-secondary-400 font-semibold">CNN</div>
              <div className="text-secondary-400 font-semibold">Bankrate</div>
              <div className="text-secondary-400 font-semibold">Bloomberg</div>
              <div className="text-secondary-400 font-semibold">Forbes</div>
              <div className="text-secondary-400 font-semibold">MarketWatch</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Customers Prefer Section */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className={`${raleway.className} text-4xl font-bold text-primary-800 mb-6`}>
              Why Customers Prefer Burial Savings
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature Cards */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded"></div>
              </div>
              <h4 className={`${raleway.className} text-xl font-semibold text-primary-800 mb-4`}>
                Fixed Premiums
              </h4>
              <p className={`${inter.className} text-secondary-600`}>
                Premiums remain consistent over time and are not subject to age-based increases.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded"></div>
              </div>
              <h4 className={`${raleway.className} text-xl font-semibold text-primary-800 mb-4`}>
                Simplified Issue
              </h4>
              <p className={`${inter.className} text-secondary-600`}>
                No medical exams required; eligibility based on basic health questions.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded"></div>
              </div>
              <h4 className={`${raleway.className} text-xl font-semibold text-primary-800 mb-4`}>
                Coverage Amounts
              </h4>
              <p className={`${inter.className} text-secondary-600`}>
                Typically ranges from $5,000 to $25,000 depending on the individual.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded"></div>
              </div>
              <h4 className={`${raleway.className} text-xl font-semibold text-primary-800 mb-4`}>
                Beneficiary Control
              </h4>
              <p className={`${inter.className} text-secondary-600`}>
                The Policyholder chooses a trusted beneficiary to handle the funeral arrangements.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded"></div>
              </div>
              <h4 className={`${raleway.className} text-xl font-semibold text-primary-800 mb-4`}>
                Quick Payouts
              </h4>
              <p className={`${inter.className} text-secondary-600`}>
                Most claims are paid within days, allowing beneficiaries to access funds promptly.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6">
                <div className="w-8 h-8 bg-primary-600 rounded"></div>
              </div>
              <h4 className={`${raleway.className} text-xl font-semibold text-primary-800 mb-4`}>
                Portable Policies
              </h4>
              <p className={`${inter.className} text-secondary-600`}>
                Burial insurance stays with you regardless of employment or location changes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What is Burial Insurance Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className={`${raleway.className} text-4xl font-bold text-primary-800 mb-6`}>
                What is Burial Insurance?
              </h3>
              <p className={`${inter.className} text-lg text-secondary-600 mb-6`}>
                Burial insurance, often called final expense insurance, is a small-value life insurance policy specifically designed to cover costs related to end-of-life arrangements. These include funeral services, burial or cremation expenses, unpaid medical bills, and other final obligations.
              </p>
              <p className={`${inter.className} text-lg text-secondary-600 mb-8`}>
                Unlike traditional life insurance, burial insurance is tailored to be accessible, affordable, and focused. Whether you're seeking to plan or assisting a loved one, it offers direct support for final needs without burdening surviving family members with sudden expenses.
              </p>
              <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                More About Us
              </button>
            </div>
            <div className="bg-primary-50 p-8 rounded-lg">
              <div className="text-center">
                <div className="w-24 h-24 bg-primary-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded"></div>
                </div>
                <h4 className={`${raleway.className} text-2xl font-semibold text-primary-800 mb-4`}>
                  Providing the Best Future for Your Best Living
                </h4>
                <p className={`${inter.className} text-secondary-600 mb-6`}>
                  Secure your family's future with Burial Savings, providing flexible plans for peace of mind, dignity, and financial protection.
                </p>
                <button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-primary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className={`${raleway.className} text-4xl font-bold text-primary-800 mb-6`}>
              Get A Free Coverage Estimate
            </h3>
            <p className={`${inter.className} text-lg text-secondary-600`}>
              Burial Savings offers a simplified, streamlined approach that removes guesswork, reduces delays, and increases clarity at every step.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-sm">
            <form className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">First Name</label>
                <input type="text" className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Last Name</label>
                <input type="text" className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Phone</label>
                <input type="tel" className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent" />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="w-full bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors">
                  Get Free Quotes
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className={`${raleway.className} text-xl font-semibold mb-4`}>Burial Savings</h4>
              <p className={`${inter.className} text-primary-200 mb-4`}>
                Offering thoughtfully designed burial insurance savings plans and funeral expense planning tools.
              </p>
            </div>
            <div>
              <h4 className={`${raleway.className} text-xl font-semibold mb-4`}>Services</h4>
              <ul className={`${inter.className} text-primary-200 space-y-2`}>
                <li>Burial Insurance</li>
                <li>Pre-Need Funeral Insurance</li>
                <li>Simplified Issue Life Insurance</li>
                <li>Guaranteed Issue Life Insurance</li>
                <li>Term Burial Insurance</li>
                <li>Whole Life Burial Insurance</li>
              </ul>
            </div>
            <div>
              <h4 className={`${raleway.className} text-xl font-semibold mb-4`}>Get in Touch</h4>
              <p className={`${inter.className} text-primary-200 mb-2`}>info@burialsavings.com</p>
              <p className={`${inter.className} text-primary-200`}>(647) 709-5026</p>
            </div>
          </div>
          <div className="border-t border-primary-700 mt-8 pt-8 text-center">
            <p className={`${inter.className} text-primary-200`}>
              Copyright © 2025, All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
