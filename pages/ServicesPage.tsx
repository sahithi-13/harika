import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { FileText, Calculator, Shield, Users, Clock, TrendingUp } from 'lucide-react'

export const ServicesPage: React.FC = () => {
  const services = [
    {
      icon: FileText,
      title: 'ITR Filing',
      description: 'Complete income tax return filing for individuals and businesses with expert assistance.',
      features: ['All ITR forms', 'Expert review', 'Quick processing', 'Document upload']
    },
    {
      icon: Calculator,
      title: 'GST Compliance',
      description: 'Comprehensive GST registration, return filing, and compliance management.',
      features: ['GST registration', 'Monthly returns', 'Annual returns', 'GST audit']
    },
    {
      icon: Shield,
      title: 'Tax Planning',
      description: 'Strategic tax planning to minimize your tax liability while staying compliant.',
      features: ['Tax optimization', 'Investment planning', 'Risk assessment', 'Year-round support']
    },
    {
      icon: Users,
      title: 'CA Consultation',
      description: 'One-on-one consultation with experienced chartered accountants.',
      features: ['Expert advice', 'Tax queries', 'Financial planning', 'Business advisory']
    },
    {
      icon: Clock,
      title: 'TDS/TCS Management',
      description: 'Complete TDS/TCS compliance including deduction, filing, and certificates.',
      features: ['TDS deduction', 'TDS filing', 'Form 16/16A', 'TDS returns']
    },
    {
      icon: TrendingUp,
      title: 'Business Compliance',
      description: 'End-to-end compliance solutions for businesses of all sizes.',
      features: ['Company registration', 'Annual compliance', 'ROC filings', 'Legal compliance']
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
        <p className="text-xl text-gray-600 mb-8">
          Comprehensive tax and compliance solutions for individuals and businesses
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {services.map((service, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <service.icon className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-xl font-semibold">{service.title}</h3>
            </div>
            <p className="text-gray-600 mb-4">{service.description}</p>
            <ul className="space-y-2 mb-6">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center text-sm text-gray-600">
                  <span className="h-2 w-2 bg-blue-600 rounded-full mr-2"></span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link to="/register">
              <Button variant="outline" className="w-full">
                Learn More
              </Button>
            </Link>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-blue-50 rounded-lg p-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            We offer tailored solutions to meet your specific tax and compliance needs
          </p>
          <Link to="/contact">
            <Button variant="default" size="lg">
              Get Custom Quote
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
