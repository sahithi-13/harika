import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  Building, 
  FileCheck, 
  Shield, 
  Users, 
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Clock,
  TrendingUp,
  Award,
  ExternalLink
} from 'lucide-react'
import { 
  redirectToMCAPortal, 
  redirectToCompanyRegistration, 
  redirectToLLPRegistration
} from '../utils/governmentLinks'

export const CompanyRegistrationPage: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState('private-limited')

  const companyTypes = [
    {
      id: 'private-limited',
      name: 'Private Limited Company',
      price: '₹4,999',
      description: 'Most popular choice for businesses',
      features: [
        'Limited liability protection',
        'Separate legal entity',
        'Easy to raise funds',
        'Professional credibility',
        'Perpetual succession',
        'Tax benefits'
      ],
      popular: true
    },
    {
      id: 'llp',
      name: 'Limited Liability Partnership',
      price: '₹3,999',
      description: 'Ideal for professional services',
      features: [
        'Limited liability for partners',
        'No minimum capital requirement',
        'Lower compliance burden',
        'Flexible management',
        'Tax advantages',
        'Easy to dissolve'
      ],
      popular: false
    },
    {
      id: 'opc',
      name: 'One Person Company',
      price: '₹6,999',
      description: 'For solo entrepreneurs',
      features: [
        'Single shareholder company',
        'Limited liability protection',
        'Separate legal entity',
        'Easy compliance',
        'Professional image',
        'Easy to convert'
      ],
      popular: false
    },
    {
      id: 'public-limited',
      name: 'Public Limited Company',
      price: '₹8,999',
      description: 'For large businesses planning IPO',
      features: [
        'Can raise public funds',
        'Share trading possible',
        'Limited liability',
        'Professional management',
        'High credibility',
        'Growth potential'
      ],
      popular: false
    }
  ]

  const requiredDocuments = [
    {
      category: 'Director Documents',
      documents: [
        'PAN Card of all Directors',
        'Aadhaar Card of all Directors',
        'Passport Size Photographs',
        'Email Address & Mobile Number',
        'Educational Qualifications'
      ]
    },
    {
      category: 'Business Documents',
      documents: [
        'Proposed Company Names (6 options)',
        'Main Business Activity',
        'Authorized Capital Details',
        'Shareholder Information',
        'Registered Office Address Proof'
      ]
    },
    {
      category: 'Address Proof',
      documents: [
        'Registered Office Proof',
        'NOC from Property Owner',
        'Utility Bills',
        'Rent Agreement (if rented)',
        'Sale Deed (if owned)'
      ]
    }
  ]

  const processSteps = [
    {
      icon: Users,
      title: 'Name Approval',
      description: 'Get unique company name approved by ROC'
    },
    {
      icon: FileCheck,
      title: 'Document Preparation',
      description: 'Prepare MOA, AOA, and other legal documents'
    },
    {
      icon: Shield,
      title: 'Filing with ROC',
      description: 'Submit incorporation documents to Registrar of Companies'
    },
    {
      icon: Award,
      title: 'Certificate of Incorporation',
      description: 'Receive Company Incorporation Certificate and PAN/TAN'
    }
  ]

  const benefits = [
    {
      title: 'Limited Liability',
      description: 'Personal assets protected from business debts',
      icon: Shield
    },
    {
      title: 'Easy Fundraising',
      description: 'Attract investors and raise capital easily',
      icon: TrendingUp
    },
    {
      title: 'Tax Benefits',
      description: 'Various tax deductions and benefits available',
      icon: Award
    },
    {
      title: 'Professional Image',
      description: 'Enhanced credibility with customers and suppliers',
      icon: Building
    },
    {
      title: 'Perpetual Succession',
      description: 'Business continues regardless of ownership changes',
      icon: Clock
    },
    {
      title: 'Separate Legal Entity',
      description: 'Company has its own legal identity',
      icon: FileCheck
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <div className="p-4 bg-purple-100 rounded-full">
            <Building className="h-12 w-12 text-purple-600" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Company Registration Services</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Register your company with expert guidance. 
          Choose between professional assistance or self-registration on the official government portal.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-purple-600 text-white hover:bg-purple-700"
            onClick={redirectToCompanyRegistration}
          >
            Register on Government Portal
            <ExternalLink className="ml-2 h-5 w-5" />
          </Button>
          <Link to="/contact">
            <Button size="lg" variant="outline">
              Talk to Expert
            </Button>
          </Link>
        </div>
      </div>

      {/* Government Company Registration Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Government Company Registration Services</h2>
        <div className="bg-purple-50 rounded-lg p-8">
          <p className="text-center text-gray-700 mb-8">
            Access official company registration government portals directly for self-service options
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={redirectToCompanyRegistration}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Building className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">Company Registration</h3>
              <p className="text-sm text-gray-600">Register company on MCA portal</p>
            </button>

            <button
              onClick={redirectToLLPRegistration}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Shield className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">LLP Registration</h3>
              <p className="text-sm text-gray-600">Register LLP on official portal</p>
            </button>

            <button
              onClick={redirectToMCAPortal}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <FileCheck className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">MCA Portal</h3>
              <p className="text-sm text-gray-600">Ministry of Corporate Affairs portal</p>
            </button>

            <button
              onClick={() => window.open('https://www.mca.gov.in/MinistryV2/mca/din/dinForm.html', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <Users className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">DIN Application</h3>
              <p className="text-sm text-gray-600">Apply for Director Identification Number</p>
            </button>

            <button
              onClick={() => window.open('https://www.llp.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <CheckCircle className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">LLP Portal</h3>
              <p className="text-sm text-gray-600">Limited Liability Partnership portal</p>
            </button>

            <button
              onClick={() => window.open('https://www.digilocker.gov.in/', '_blank')}
              className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-all text-left group"
            >
              <div className="flex items-center mb-3">
                <AlertCircle className="h-6 w-6 text-purple-600 mr-3" />
                <ExternalLink className="h-4 w-4 text-gray-400 group-hover:text-purple-600" />
              </div>
              <h3 className="font-semibold mb-2">DigiLocker</h3>
              <p className="text-sm text-gray-600">Store company documents digitally</p>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-4 gap-8 mb-16">
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">2,000+</div>
          <div className="text-gray-600">Companies Registered</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">7-10 days</div>
          <div className="text-gray-600">Average Time</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
          <div className="text-gray-600">Success Rate</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">4.9/5</div>
          <div className="text-gray-600">Client Rating</div>
        </div>
      </div>

      {/* Company Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Choose Your Company Type</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {companyTypes.map((type) => (
            <div
              key={type.id}
              className={`relative bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-all cursor-pointer ${
                selectedPlan === type.id ? 'ring-2 ring-purple-600' : ''
              }`}
              onClick={() => setSelectedPlan(type.id)}
            >
              {type.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-3 py-1 rounded-full text-xs">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-4">
                <h3 className="text-lg font-bold mb-2">{type.name}</h3>
                <div className="text-2xl font-bold text-purple-600 mb-2">{type.price}</div>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
              <ul className="space-y-2 mb-4">
                {type.features.slice(0, 3).map((feature, index) => (
                  <li key={index} className="flex items-center text-xs text-gray-700">
                    <CheckCircle className="h-3 w-3 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                size="sm"
                className="w-full"
                variant={selectedPlan === type.id ? 'default' : 'outline'}
              >
                {selectedPlan === type.id ? 'Selected' : 'Select'}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Benefits Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Benefits of Company Registration</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center mb-4">
                <div className="p-3 bg-purple-100 rounded-lg mr-4">
                  <benefit.icon className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold">{benefit.title}</h3>
              </div>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Required Documents */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Required Documents</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {requiredDocuments.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.documents.map((doc, docIndex) => (
                  <li key={docIndex} className="flex items-center text-gray-700">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-12">Company Registration Process</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="p-4 bg-purple-100 rounded-full">
                  <step.icon className="h-8 w-8 text-purple-600" />
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Important Information */}
      <div className="mb-16 bg-blue-50 border border-blue-200 rounded-lg p-8">
        <div className="flex items-start mb-4">
          <AlertCircle className="h-6 w-6 text-blue-600 mr-3 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Important Information</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-700">
              <div>
                <p className="font-medium">Minimum Requirements:</p>
                <p>• 2 Directors for Private Limited</p>
                <p>• 1 Director for OPC</p>
                <p>• No minimum capital requirement</p>
                <p>• At least 1 Director must be Indian resident</p>
              </div>
              <div>
                <p className="font-medium">Post-Registration Compliance:</p>
                <p>• Board Meetings (Quarterly)</p>
                <p>• Annual Return Filing</p>
                <p>• GST Registration (if applicable)</p>
                <p>• Bank Account Opening</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Company?</h2>
        <p className="text-xl mb-8">
          Let our experts handle your company registration while you focus on your business
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/register">
            <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              Start Registration
            </Button>
          </Link>
          <Link to="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-purple-600">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
