import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { 
  FileText, 
  Calculator, 
  Shield, 
  Users, 
  Building, 
  TrendingUp,
  ChevronRight,
  Star,
  Clock,
  CheckCircle
} from 'lucide-react'

export const AllServicesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Services', icon: FileText },
    { id: 'income-tax', name: 'Income Tax', icon: Calculator },
    { id: 'gst', name: 'GST Services', icon: Shield },
    { id: 'tds', name: 'TDS & Form 16', icon: FileText },
    { id: 'epfo', name: 'EPFO & UAN', icon: Users },
    { id: 'business', name: 'Business Services', icon: Building }
  ]

  const services = [
    // Income Tax Services
    {
      id: 'itr-filing',
      title: 'ITR Filing',
      description: 'Complete income tax return filing for individuals and businesses with expert assistance',
      category: 'income-tax',
      icon: FileText,
      price: 'Starting from ₹999',
      rating: 4.8,
      duration: '1-2 days',
      features: ['All ITR forms', 'Expert review', 'Quick processing', 'Document upload'],
      link: '/services/itr-filing'
    },
    {
      id: 'tax-planning',
      title: 'Tax Planning',
      description: 'Strategic tax planning to minimize your tax liability while staying compliant',
      category: 'income-tax',
      icon: Calculator,
      price: 'Starting from ₹1,999',
      rating: 4.9,
      duration: '2-3 days',
      features: ['Tax optimization', 'Investment planning', 'Risk assessment', 'Year-round support'],
      link: '/services/tax-planning'
    },
    {
      id: 'tax-notice',
      title: 'Tax Notice Help',
      description: 'Professional assistance for handling income tax notices and queries',
      category: 'income-tax',
      icon: Shield,
      price: 'Starting from ₹2,999',
      rating: 4.7,
      duration: '3-5 days',
      features: ['Notice analysis', 'Response drafting', 'Representation', 'Follow-up support'],
      link: '/services/tax-notice'
    },
    {
      id: 'nri-taxation',
      title: 'NRI Taxation',
      description: 'Specialized tax services for Non-Resident Indians and their income',
      category: 'income-tax',
      icon: Users,
      price: 'Starting from ₹3,999',
      rating: 4.8,
      duration: '3-4 days',
      features: ['NRI status analysis', 'DTAA benefits', 'Foreign income', 'Tax filing'],
      link: '/services/nri-taxation'
    },

    // GST Services
    {
      id: 'gst-registration',
      title: 'GST Registration',
      description: 'Complete GST registration assistance for businesses of all sizes',
      category: 'gst',
      icon: Shield,
      price: 'Starting from ₹1,499',
      rating: 4.9,
      duration: '3-5 days',
      features: ['Expert guidance', 'Document preparation', 'GSTIN application', 'Follow-up support'],
      link: '/services/gst-registration'
    },
    {
      id: 'gst-returns',
      title: 'GST Returns Filing',
      description: 'Monthly and quarterly GST return filing with accuracy guarantee',
      category: 'gst',
      icon: Calculator,
      price: 'Starting from ₹999/month',
      rating: 4.8,
      duration: '1-2 days',
      features: ['GSTR-1 filing', 'GSTR-3B filing', 'GSTR-9 annual return', 'Late filing support'],
      link: '/services/gst-returns'
    },
    {
      id: 'e-way-bill',
      title: 'E-Way Bill',
      description: 'Generate and manage e-way bills for goods transportation',
      category: 'gst',
      icon: TrendingUp,
      price: 'Starting from ₹499',
      rating: 4.7,
      duration: 'Same day',
      features: ['E-way bill generation', 'Bulk generation', 'Vehicle management', 'Compliance tracking'],
      link: '/services/e-way-bill'
    },
    {
      id: 'e-invoicing',
      title: 'E-Invoicing',
      description: 'Mandatory e-invoicing compliance for large businesses',
      category: 'gst',
      icon: FileText,
      price: 'Starting from ₹2,999',
      rating: 4.6,
      duration: '2-3 days',
      features: ['Invoice generation', 'IRN generation', 'QR code creation', 'API integration'],
      link: '/services/e-invoicing'
    },

    // TDS & Form 16 Services
    {
      id: 'form16-generation',
      title: 'Form 16 Generation',
      description: 'Generate Form 16 for your employees with accurate tax calculations',
      category: 'tds',
      icon: FileText,
      price: 'Starting from ₹499',
      rating: 4.8,
      duration: '1-2 days',
      features: ['Automatic calculations', 'Multiple employees', 'PDF generation', 'Digital signatures'],
      link: '/services/form16-generation'
    },
    {
      id: 'form16a-generation',
      title: 'Form 16A Generation',
      description: 'Generate Form 16A for various deductions and payments',
      category: 'tds',
      icon: FileText,
      price: 'Starting from ₹299',
      rating: 4.7,
      duration: '1 day',
      features: ['TDS certificates', 'Multiple deductees', 'Quarterly filing', 'Online submission'],
      link: '/services/form16a-generation'
    },
    {
      id: 'tds-returns',
      title: 'TDS Returns Filing',
      description: 'Complete TDS return filing for all deductees',
      category: 'tds',
      icon: Calculator,
      price: 'Starting from ₹749',
      rating: 4.8,
      duration: '2-3 days',
      features: ['Quarterly returns', 'Correction returns', 'Challan payment', 'Form 16/16A'],
      link: '/services/tds-returns'
    },
    {
      id: 'tds-compliance',
      title: 'TDS Compliance',
      description: 'Complete TDS compliance and filing services',
      category: 'tds',
      icon: Shield,
      price: 'Starting from ₹1,999',
      rating: 4.9,
      duration: 'Ongoing',
      features: ['TDS return filing', 'Challan payment', 'Correction returns', 'Notice handling'],
      link: '/services/tds-compliance'
    },

    // EPFO & UAN Services
    {
      id: 'uan-activation',
      title: 'UAN Activation',
      description: 'Get your Universal Account Number and activate EPF services',
      category: 'epfo',
      icon: Users,
      price: 'Starting from ₹299',
      rating: 4.7,
      duration: '1-2 days',
      features: ['UAN generation', 'Member activation', 'Document upload', 'KYC verification'],
      link: '/services/uan-activation'
    },
    {
      id: 'epf-withdrawal',
      title: 'EPF Withdrawal',
      description: 'Complete EPF withdrawal assistance for various scenarios',
      category: 'epfo',
      icon: Calculator,
      price: 'Starting from ₹499',
      rating: 4.8,
      duration: '3-5 days',
      features: ['Full withdrawal', 'Partial withdrawal', 'Emergency withdrawal', 'Online process'],
      link: '/services/epf-withdrawal'
    },
    {
      id: 'pf-transfer',
      title: 'PF Transfer',
      description: 'Transfer your PF when changing jobs',
      category: 'epfo',
      icon: TrendingUp,
      price: 'Starting from ₹399',
      rating: 4.6,
      duration: '5-7 days',
      features: ['Form 13 filing', 'Online transfer', 'Status tracking', 'Multiple accounts'],
      link: '/services/pf-transfer'
    },
    {
      id: 'pension-services',
      title: 'Pension Services',
      description: 'Complete pension scheme management and claims',
      category: 'epfo',
      icon: Shield,
      price: 'Starting from ₹799',
      rating: 4.7,
      duration: '5-10 days',
      features: ['Pension calculation', 'Scheme certificate', 'Nomination update', 'Pension withdrawal'],
      link: '/services/pension-services'
    },

    // Business Services
    {
      id: 'company-registration',
      title: 'Company Registration',
      description: 'Register your company with expert guidance and support',
      category: 'business',
      icon: Building,
      price: 'Starting from ₹4,999',
      rating: 4.9,
      duration: '7-10 days',
      features: ['Private limited', 'LLP registration', 'Public limited', 'One person company'],
      link: '/services/company-registration'
    },
    {
      id: 'msme-registration',
      title: 'MSME Registration',
      description: 'Register your business under MSME for benefits and subsidies',
      category: 'business',
      icon: Building,
      price: 'Starting from ₹999',
      rating: 4.8,
      duration: '3-5 days',
      features: ['Udyog Aadhaar', 'MSME certificate', 'Government benefits', 'Bank loans'],
      link: '/services/msme-registration'
    },
    {
      id: 'trademark-registration',
      title: 'Trademark Registration',
      description: 'Protect your brand with trademark registration',
      category: 'business',
      icon: Shield,
      price: 'Starting from ₹3,999',
      rating: 4.7,
      duration: '10-15 days',
      features: ['Brand protection', 'Logo registration', 'Name registration', 'Legal support'],
      link: '/services/trademark-registration'
    },
    {
      id: 'business-compliance',
      title: 'Business Compliance',
      description: 'Complete business compliance and regulatory services',
      category: 'business',
      icon: FileText,
      price: 'Starting from ₹2,999',
      rating: 4.8,
      duration: 'Ongoing',
      features: ['Annual compliance', 'ROC filings', 'Board meetings', 'Statutory registers'],
      link: '/services/business-compliance'
    }
  ]

  const filteredServices = activeCategory === 'all' 
    ? services 
    : services.filter(service => service.category === activeCategory)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">All Services</h1>
        <p className="text-xl text-gray-600 mb-8">
          Complete range of tax and compliance services for individuals and businesses
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center px-6 py-3 rounded-lg font-medium transition-colors ${
                activeCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <category.icon className="h-5 w-5 mr-2" />
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredServices.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
          >
            {/* Service Header */}
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                  <service.icon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-blue-600">{service.price}</div>
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock className="h-3 w-3 mr-1" />
                    {service.duration}
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              
              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(service.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="ml-2 text-sm text-gray-600">{service.rating}</span>
              </div>
            </div>

            {/* Features */}
            <div className="p-6">
              <div className="space-y-2 mb-6">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Link to={service.link}>
                <Button className="w-full group-hover:bg-blue-700 transition-colors">
                  Learn More
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Need Custom Service?</h2>
        <p className="text-xl mb-8">
          Our experts can create tailored solutions for your specific needs
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              Get Custom Quote
            </Button>
          </Link>
          <Link to="/register">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
