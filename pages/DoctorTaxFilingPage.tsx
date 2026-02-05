import React, { useState } from 'react'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { FileText, Users, Stethoscope, CheckCircle, ArrowRight, Phone, Mail, ExternalLink } from 'lucide-react'
import { redirectToIncomeTaxPortal, redirectToIncomeTaxPayment } from '../utils/governmentLinks'

export function DoctorTaxFilingPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    experience: '',
    annualIncome: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Doctor tax filing form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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
                  <Stethoscope className="h-16 w-16" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Specialized Tax Filing for Medical Professionals
                </h1>
                <p className="text-xl mb-8 text-blue-100">
                  Expert tax solutions tailored for doctors, surgeons, and healthcare practitioners
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                    onClick={redirectToIncomeTaxPortal}
                  >
                    File on Government Portal
                    <ExternalLink className="ml-2 h-5 w-5 inline" />
                  </button>
                  <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
                    Talk to Expert
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Government Doctor Tax Services */}
          <section className="py-16 bg-blue-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Government Doctor Tax Services</h2>
                <p className="text-center text-gray-700 mb-8">
                  Access official tax government portals directly for self-service options
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <button
                    onClick={redirectToIncomeTaxPortal}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <FileText className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Income Tax Portal</h3>
                    <p className="text-sm text-gray-600">File ITR for medical professionals</p>
                  </button>

                  <button
                    onClick={redirectToIncomeTaxPayment}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Stethoscope className="h-6 w-6 text-blue-600 mr-3" />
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
                      <Users className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Form 10B</h3>
                    <p className="text-sm text-gray-600">Tax audit form for professionals</p>
                  </button>

                  <button
                    onClick={() => window.open('https://www.incometaxindiaefiling.gov.in/home', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <CheckCircle className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Professional Income</h3>
                    <p className="text-sm text-gray-600">Professional income tax filing</p>
                  </button>

                  <button
                    onClick={() => window.open('https://tin.tin.nsdl.com/oltas/refundstatus.html', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Phone className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Refund Status</h3>
                    <p className="text-sm text-gray-600">Check tax refund status</p>
                  </button>

                  <button
                    onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
                    className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
                  >
                    <div className="flex items-center mb-3">
                      <Mail className="h-6 w-6 text-blue-600 mr-3" />
                      <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">DigiLocker</h3>
                    <p className="text-sm text-gray-600">Store tax documents digitally</p>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Why Doctors Need Special Tax Filing */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Why Doctors Need Specialized Tax Services</h2>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <FileText className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-3">Complex Income Sources</h3>
                    <p className="text-gray-600">Multiple income streams from practice, consultations, and hospital visits require expert handling</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <Users className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-3">Professional Expenses</h3>
                    <p className="text-gray-600">Maximize deductions on equipment, clinic expenses, and professional development costs</p>
                  </div>
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <CheckCircle className="h-12 w-12 text-blue-600 mb-4" />
                    <h3 className="text-xl font-semibold mb-3">Compliance Assurance</h3>
                    <p className="text-gray-600">Ensure complete compliance with healthcare industry-specific tax regulations</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Tax Benefits for Doctors */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Exclusive Tax Benefits for Medical Professionals</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Depreciation on Medical Equipment</h4>
                        <p className="text-gray-600">Claim depreciation on expensive medical instruments and machinery</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Clinic Operating Expenses</h4>
                        <p className="text-gray-600">Deduct rent, utilities, staff salaries, and clinic maintenance costs</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Professional Development</h4>
                        <p className="text-gray-600">Tax benefits on conference attendance, training, and medical journals</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Vehicle Expenses</h4>
                        <p className="text-gray-600">Deduct expenses on vehicles used for professional purposes</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Insurance Premiums</h4>
                        <p className="text-gray-600">Professional indemnity insurance and medical liability coverage</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold">Research & Development</h4>
                        <p className="text-gray-600">Benefits for medical research and clinical trial participation</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Lead Capture Form */}
          <section className="py-16 bg-blue-600 text-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-8">Get Expert Tax Assistance</h2>
                <div className="bg-white rounded-lg p-8 text-gray-800">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Specialization *</label>
                        <select
                          name="specialization"
                          value={formData.specialization}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          <option value="">Select Specialization</option>
                          <option value="general-practitioner">General Practitioner</option>
                          <option value="surgeon">Surgeon</option>
                          <option value="pediatrician">Pediatrician</option>
                          <option value="gynecologist">Gynecologist</option>
                          <option value="cardiologist">Cardiologist</option>
                          <option value="orthopedic">Orthopedic</option>
                          <option value="dentist">Dentist</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Years of Experience</label>
                        <input
                          type="number"
                          name="experience"
                          value={formData.experience}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Annual Income Range</label>
                        <select
                          name="annualIncome"
                          value={formData.annualIncome}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select Income Range</option>
                          <option value="below-10lakh">Below ₹10 Lakhs</option>
                          <option value="10-25lakh">₹10 - ₹25 Lakhs</option>
                          <option value="25-50lakh">₹25 - ₹50 Lakhs</option>
                          <option value="50lakh-above">Above ₹50 Lakhs</option>
                        </select>
                      </div>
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

          {/* Process Workflow */}
          <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-center mb-12">Our Simple Process</h2>
                <div className="grid md:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600">1</span>
                    </div>
                    <h3 className="font-semibold mb-2">Consultation</h3>
                    <p className="text-gray-600 text-sm">Initial discussion about your practice and income sources</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600">2</span>
                    </div>
                    <h3 className="font-semibold mb-2">Document Collection</h3>
                    <p className="text-gray-600 text-sm">Gather all necessary financial documents and receipts</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600">3</span>
                    </div>
                    <h3 className="font-semibold mb-2">Tax Planning</h3>
                    <p className="text-gray-600 text-sm">Strategic tax planning to maximize your benefits</p>
                  </div>
                  <div className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-2xl font-bold text-blue-600">4</span>
                    </div>
                    <h3 className="font-semibold mb-2">Filing & Support</h3>
                    <p className="text-gray-600 text-sm">Complete filing and ongoing support throughout the year</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-8">Need Immediate Assistance?</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Call Us</h3>
                    <p className="text-gray-600 mb-4">Speak directly with our tax experts</p>
                    <a href="tel:+919876543210" className="text-blue-600 font-semibold">+91 98765 43210</a>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Email Us</h3>
                    <p className="text-gray-600 mb-4">Get detailed consultation via email</p>
                    <a href="mailto:doctors@etaxmentor.com" className="text-blue-600 font-semibold">doctors@etaxmentor.com</a>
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
