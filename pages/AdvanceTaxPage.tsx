import React, { useState } from 'react'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { Calculator, Calendar, AlertCircle, CheckCircle, ArrowRight, Phone, Mail, Download, ExternalLink } from 'lucide-react'
import { redirectToIncomeTaxPortal, redirectToIncomeTaxPayment } from '../utils/governmentLinks'

export function AdvanceTaxPage() {
  const [calculatorData, setCalculatorData] = useState({
    annualIncome: '',
    currentTax: '',
    advanceTaxPaid: '',
    tdsDeducted: ''
  })

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    annualIncomeRange: ''
  })

  const calculateAdvanceTax = () => {
    const income = parseFloat(calculatorData.annualIncome) || 0
    const currentTaxPaid = parseFloat(calculatorData.advanceTaxPaid) || 0
    const tdsAmount = parseFloat(calculatorData.tdsDeducted) || 0
    
    // Simplified tax calculation (in real implementation, use actual tax slabs)
    let estimatedTax = 0
    if (income <= 250000) {
      estimatedTax = 0
    } else if (income <= 500000) {
      estimatedTax = (income - 250000) * 0.05
    } else if (income <= 1000000) {
      estimatedTax = 12500 + (income - 500000) * 0.2
    } else {
      estimatedTax = 112500 + (income - 1000000) * 0.3
    }
    
    const remainingTax = Math.max(0, estimatedTax - currentTaxPaid - tdsAmount)
    
    return {
      estimatedTax: estimatedTax.toFixed(2),
      remainingTax: remainingTax.toFixed(2),
      totalPaid: (currentTaxPaid + tdsAmount).toFixed(2)
    }
  }

  const handleCalculatorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCalculatorData({
      ...calculatorData,
      [e.target.name]: e.target.value
    })
  }

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    })
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Contact form submitted:', contactForm)
  }

  const calculation = calculateAdvanceTax()

  const dueDates = [
    { date: '15 June', percentage: '15%', description: 'First installment' },
    { date: '15 September', percentage: '45%', description: 'Second installment (45% total)' },
    { date: '15 December', percentage: '75%', description: 'Third installment (75% total)' },
    { date: '15 March', percentage: '100%', description: 'Final installment (100% total)' }
  ]

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          {/* Hero Section */}
          <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <div className="flex justify-center mb-6">
                  <Calculator className="h-16 w-16" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Advance Tax Calculator & Guide
                </h1>
                <p className="text-xl mb-8 text-blue-100">
                  Calculate your advance tax liability and avoid penalties with timely payments
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    onClick={redirectToIncomeTaxPortal}
                  >
                    Pay on Government Portal
                    <ExternalLink className="ml-2 h-5 w-5 inline" />
                  </button>
                  <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                    Expert Assistance
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* What is Advance Tax */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">What is Advance Tax?</h2>
                <div className="grid md:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Understanding Advance Tax</h3>
                    <p className="text-gray-600 mb-4">
                      Advance tax is the income tax payable if your tax liability after TDS deduction exceeds ₹10,000 in a financial year. 
                      Instead of paying the entire amount at year-end, you pay it in installments throughout the year.
                    </p>
                    <p className="text-gray-600 mb-4">
                      This "pay-as-you-earn" system helps the government maintain steady revenue flow and prevents 
                      last-minute financial burden on taxpayers.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Who Needs to Pay?</h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <p className="text-gray-600">Salaried employees with income &gt; ₹10 lakh after TDS</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <p className="text-gray-600">Business owners and self-employed professionals</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <p className="text-gray-600">Freelancers and consultants</p>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                        <p className="text-gray-600">Anyone with capital gains, rental income, or other sources</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Government Advance Tax Services */}
          <section className="py-16 bg-blue-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Government Advance Tax Services</h2>
                <p className="text-center text-gray-700 mb-8">
                  Access official advance tax government portals directly for self-service options
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <button
                    onClick={redirectToIncomeTaxPortal}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Calculator className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Income Tax Portal</h3>
                    <p className="text-sm text-gray-600">Calculate and pay advance tax online</p>
                  </button>

                  <button
                    onClick={redirectToIncomeTaxPayment}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Download className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Tax Payment Portal</h3>
                    <p className="text-sm text-gray-600">Pay advance tax online</p>
                  </button>

                  <button
                    onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Calendar className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Due Date Calendar</h3>
                    <p className="text-sm text-gray-600">Check advance tax due dates</p>
                  </button>

                  <button
                    onClick={() => window.open('https://tin.tin.nsdl.com/oltas/refundstatus.html', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Refund Status</h3>
                    <p className="text-sm text-gray-600">Check tax refund status</p>
                  </button>

                  <button
                    onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <AlertCircle className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Tax Calculator</h3>
                    <p className="text-sm text-gray-600">Official tax calculation tools</p>
                  </button>

                  <button
                    onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Phone className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">DigiLocker</h3>
                    <p className="text-sm text-gray-600">Store tax documents digitally</p>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Advance Tax Calculator */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Advance Tax Calculator</h2>
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <h3 className="text-xl font-semibold">Enter Your Details</h3>
                      <div>
                        <label className="block text-sm font-medium mb-2">Estimated Annual Income</label>
                        <input
                          type="number"
                          name="annualIncome"
                          value={calculatorData.annualIncome}
                          onChange={handleCalculatorChange}
                          placeholder="₹ 0"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Advance Tax Already Paid</label>
                        <input
                          type="number"
                          name="advanceTaxPaid"
                          value={calculatorData.advanceTaxPaid}
                          onChange={handleCalculatorChange}
                          placeholder="₹ 0"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">TDS Deducted</label>
                        <input
                          type="number"
                          name="tdsDeducted"
                          value={calculatorData.tdsDeducted}
                          onChange={handleCalculatorChange}
                          placeholder="₹ 0"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-6 rounded-lg">
                      <h3 className="text-xl font-semibold mb-4">Calculation Results</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Estimated Tax Liability:</span>
                          <span className="font-semibold">₹ {calculation.estimatedTax}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tax Already Paid:</span>
                          <span className="font-semibold">₹ {calculation.totalPaid}</span>
                        </div>
                        <div className="border-t pt-3">
                          <div className="flex justify-between text-lg">
                            <span className="font-semibold">Remaining Advance Tax:</span>
                            <span className="font-bold text-blue-600">₹ {calculation.remainingTax}</span>
                          </div>
                        </div>
                      </div>
                      <button className="w-full mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center">
                        Get Detailed Tax Planning
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Due Dates */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Advance Tax Due Dates</h2>
                <div className="grid md:grid-cols-4 gap-6">
                  {dueDates.map((due, index) => (
                    <div key={index} className="bg-white p-6 rounded-lg shadow-md text-center">
                      <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="h-8 w-8 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-bold text-blue-600 mb-2">{due.date}</h3>
                      <p className="text-2xl font-bold mb-2">{due.percentage}</p>
                      <p className="text-gray-600 text-sm">{due.description}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-6 w-6 text-yellow-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 mb-2">Important Note</h4>
                      <p className="text-yellow-700">
                        Missing advance tax due dates attracts interest under Section 234B and 234C. 
                        The interest rate is typically 1% per month on the unpaid amount.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Penalties for Non-Payment */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Penalties for Non-Payment</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-red-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-red-800 mb-4">Section 234B</h3>
                    <p className="text-gray-700 mb-3">
                      Interest for not paying advance tax or paying less than 90% of the assessed tax.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Rate: 1% per month</li>
                      <li>• Period: From April 1 to date of tax payment</li>
                      <li>• Applicable when advance tax &lt; 90% of actual tax</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-red-800 mb-4">Section 234C</h3>
                    <p className="text-gray-700 mb-3">
                      Interest for default in payment of advance tax installments.
                    </p>
                    <ul className="space-y-2 text-gray-600">
                      <li>• Rate: 1% per month</li>
                      <li>• Period: For 3 months or actual delay period</li>
                      <li>• Calculated on each missed installment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Expert Assistance */}
          <section className="py-16 bg-blue-600 text-white">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Expert Advance Tax Assistance</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calculator className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Accurate Calculation</h3>
                    <p className="text-blue-100">Precise tax liability calculation considering all income sources and deductions</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calendar className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Timely Reminders</h3>
                    <p className="text-blue-100">Never miss due dates with our advance tax payment reminders and alerts</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">Penalty Avoidance</h3>
                    <p className="text-blue-100">Strategic planning to minimize interest and avoid penalties completely</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Form */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Get Advance Tax Help</h2>
                <div className="bg-gray-50 rounded-lg p-8">
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={contactForm.name}
                          onChange={handleContactChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={contactForm.email}
                          onChange={handleContactChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={contactForm.phone}
                          onChange={handleContactChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Annual Income Range</label>
                        <select 
                          name="annualIncomeRange" 
                          value={contactForm.annualIncomeRange} 
                          onChange={handleContactChange} 
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                          <option value="">Select Income Range</option>
                          <option value="below-5lakh">Below ₹5 Lakhs</option>
                          <option value="5-10lakh">₹5 - ₹10 Lakhs</option>
                          <option value="10-25lakh">₹10 - ₹25 Lakhs</option>
                          <option value="25lakh-above">Above ₹25 Lakhs</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Message</label>
                      <textarea
                        name="message"
                        value={contactForm.message}
                        onChange={handleContactChange}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Tell us about your advance tax concerns..."
                      ></textarea>
                    </div>
                    <div className="text-center">
                      <button
                        type="submit"
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition flex items-center mx-auto"
                      >
                        Get Expert Consultation
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Contact */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-8">Need Immediate Help?</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Call Us</h3>
                    <p className="text-gray-600 mb-4">Speak with our tax experts</p>
                    <a href="tel:+919876543210" className="text-blue-600 font-semibold">+91 98765 43210</a>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Email Us</h3>
                    <p className="text-gray-600 mb-4">Send your tax queries</p>
                    <a href="mailto:advancetax@etaxmentor.com" className="text-blue-600 font-semibold">advancetax@etaxmentor.com</a>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <Download className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Download Guide</h3>
                    <p className="text-gray-600 mb-4">Complete advance tax guide</p>
                    <button className="text-blue-600 font-semibold hover:underline">Download PDF</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  )
}
