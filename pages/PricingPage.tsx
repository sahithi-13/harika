import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, Star, ArrowRight, Phone, Mail, Shield, Zap, Crown } from 'lucide-react'

export const PricingPage: React.FC = () => {

  const pricingPlans = [
    {
      name: 'Basic',
      originalPrice: 999,
      currentPrice: 499,
      description: 'Perfect for salaried employees with Form 16',
      icon: <Shield className="h-8 w-8" />,
      features: [
        'ITR-1 (Sahaj) filing',
        'Form 16 processing',
        'Bank interest income',
        'Form 26AS/AIS review',
        'Basic tax calculations',
        'Email support',
        'Standard processing time'
      ],
      targetAudience: 'Salaried Employees',
      popular: false,
      color: 'blue'
    },
    {
      name: 'Standard',
      originalPrice: 1999,
      currentPrice: 999,
      description: 'Ideal for freelancers and consultants',
      icon: <Zap className="h-8 w-8" />,
      features: [
        'All Basic features',
        'Multiple Form 16 support',
        'Capital gains (stocks/mutual funds)',
        'Freelancer income filing',
        'NRI basic filing',
        'House property income',
        'GST compliance basics',
        'Priority email support',
        'Faster processing'
      ],
      targetAudience: 'Freelancers & Consultants',
      popular: true,
      color: 'green'
    },
    {
      name: 'Premium',
      originalPrice: 2999,
      currentPrice: 1499,
      description: 'Comprehensive solution for NRIs and complex cases',
      icon: <Crown className="h-8 w-8" />,
      features: [
        'All Standard features',
        'Business income filing',
        'Defective/Revised returns',
        'Foreign income handling',
        'Crypto trading income',
        'Advanced capital gains',
        'Rental property optimization',
        'Dedicated CA support',
        'Priority processing',
        'Phone support',
        'Tax planning consultation'
      ],
      targetAudience: 'NRIs & Business Owners',
      popular: false,
      color: 'purple'
    }
  ]

  const detailedTiers = [
    {
      name: 'Basic Tier',
      price: 799,
      originalPrice: null,
      features: [
        'eFiling for salaried individuals',
        'Form 16 processing',
        'Bank interest income filing',
        'Form 26AS/AIS review',
        'Basic tax calculations'
      ]
    },
    {
      name: 'Advanced Tier',
      price: 1499,
      originalPrice: null,
      features: [
        'All Basic Tier features',
        'Multiple Form 16 support',
        'Capital gains filing',
        'Freelancer income filing',
        'NRI filing support',
        'GST compliance basics'
      ]
    },
    {
      name: 'Premium Tier',
      price: 2499,
      originalPrice: null,
      features: [
        'All Advanced Tier features',
        'Business owners support',
        'Defective/Revised returns',
        'Foreign income handling',
        'Priority processing'
      ]
    }
  ]

  const additionalServices = [
    {
      name: 'Tax Advisory',
      price: 'Starting from ₹1,999',
      description: 'Expert CA consultation for complex tax situations'
    },
    {
      name: 'GST Registration',
      price: 'Starting from ₹2,999',
      description: 'Complete GST registration and compliance setup'
    },
    {
      name: 'Company Registration',
      price: 'Starting from ₹4,999',
      description: 'Private Limited, LLP, or Sole Proprietorship setup'
    },
    {
      name: 'All-in-One Package',
      price: 'Custom Pricing',
      description: 'Complete tax and business compliance solution'
    }
  ]

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Transparent Pricing for Every Need
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              50% OFF on all tax filing plans. Limited time offer!
            </p>
            <div className="flex justify-center items-center space-x-4">
              <span className="text-lg">Save up to ₹1,500</span>
              <div className="bg-white/20 px-4 py-2 rounded-full">
                <span className="font-semibold">Limited Time Offer</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Pricing Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Tax Filing Plans</h2>
              <p className="text-gray-600">Choose the perfect plan based on your income sources</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <div
                  key={index}
                  className={`relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 ${
                    plan.popular ? 'ring-2 ring-green-500' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 rounded-bl-lg">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm font-semibold">Most Popular</span>
                      </div>
                    </div>
                  )}

                  <div className={`p-8 ${plan.popular ? 'bg-gradient-to-b from-green-50 to-white' : ''}`}>
                    <div className="flex justify-center mb-4">
                      <div className={`p-3 rounded-full bg-${plan.color}-100 text-${plan.color}-600`}>
                        {plan.icon}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-center mb-2">{plan.name}</h3>
                    <p className="text-gray-600 text-center mb-6">{plan.description}</p>
                    
                    <div className="text-center mb-6">
                      <div className="flex items-center justify-center space-x-2">
                        <span className="text-gray-400 line-through text-lg">₹{plan.originalPrice}</span>
                        <span className="text-4xl font-bold text-blue-600">₹{plan.currentPrice}</span>
                      </div>
                      <div className="bg-red-100 text-red-600 inline-block px-3 py-1 rounded-full text-sm font-semibold mt-2">
                        50% OFF
                      </div>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg mb-6">
                      <p className="text-sm text-gray-600 text-center">
                        <span className="font-semibold">Perfect for:</span> {plan.targetAudience}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to="/register">
                      <button
                        className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                          plan.popular
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        Get Started Now
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Pricing Tiers */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Detailed Tax Filing Pricing</h2>
              <p className="text-gray-600">Comprehensive breakdown of our service tiers</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {detailedTiers.map((tier, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-8">
                  <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-6">₹{tier.price}</div>
                  <ul className="space-y-3">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Additional Services</h2>
              <p className="text-gray-600">Beyond tax filing - comprehensive business solutions</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {additionalServices.map((service, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-8 flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <span className="text-2xl font-bold text-blue-600">{service.price}</span>
                  </div>
                  <Link to="/contact">
                    <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition flex items-center">
                      Enquire Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </button>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Pricing */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Enterprise Solutions</h2>
            <p className="text-xl mb-8 text-blue-100">
              Custom pricing for businesses, audits, and complex tax requirements
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Large Businesses</h3>
                <p className="text-blue-100">Tailored solutions for corporate tax compliance</p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Tax Audits</h3>
                <p className="text-blue-100">Professional audit and compliance services</p>
              </div>
              <div className="bg-white/10 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Foreign Companies</h3>
                <p className="text-blue-100">International tax and compliance support</p>
              </div>
            </div>
            <Link to="/contact">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition flex items-center mx-auto">
                Get Custom Quote
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-8">Need Help Choosing?</h2>
            <p className="text-gray-600 mb-12">
              Our tax experts are here to help you select the perfect plan for your needs
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gray-50 p-8 rounded-lg">
                <Phone className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Call Us</h3>
                <p className="text-gray-600 mb-4">Speak with our tax consultants</p>
                <a href="tel:+919876543210" className="text-blue-600 font-semibold text-lg">+91 98765 43210</a>
              </div>
              <div className="bg-gray-50 p-8 rounded-lg">
                <Mail className="h-8 w-8 text-blue-600 mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Email Us</h3>
                <p className="text-gray-600 mb-4">Get detailed pricing information</p>
                <a href="mailto:pricing@etaxmentor.com" className="text-blue-600 font-semibold text-lg">pricing@etaxmentor.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold mb-3">What's included in the Basic plan?</h3>
                <p className="text-gray-600">
                  The Basic plan includes ITR-1 filing for salaried individuals, Form 16 processing, 
                  bank interest income, and Form 26AS/AIS review.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold mb-3">Can I upgrade my plan later?</h3>
                <p className="text-gray-600">
                  Yes, you can upgrade your plan at any time. You'll only need to pay the difference 
                  between the plans.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold mb-3">Do you offer refunds?</h3>
                <p className="text-gray-600">
                  We offer a 7-day money-back guarantee if you're not satisfied with our service, 
                  provided no work has been started on your filing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
