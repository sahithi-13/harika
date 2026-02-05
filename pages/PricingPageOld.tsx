import React from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export const PricingPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Pricing Plans</h1>
        <p className="text-xl text-gray-600 mb-8">
          Choose the perfect plan for your tax filing needs
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        <div className="border rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Basic</h3>
          <p className="text-gray-600 mb-6">Perfect for individual filers</p>
          <div className="text-3xl font-bold mb-6">₹999</div>
          <ul className="space-y-2 mb-8">
            <li>✓ ITR-1 filing</li>
            <li>✓ Basic support</li>
            <li>✓ Document upload</li>
          </ul>
          <Link to="/register">
            <Button className="w-full">Get Started</Button>
          </Link>
        </div>

        <div className="border-2 border-blue-500 rounded-lg p-8 relative">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white px-4 py-1 rounded">
            Popular
          </div>
          <h3 className="text-2xl font-bold mb-4">Professional</h3>
          <p className="text-gray-600 mb-6">For small businesses</p>
          <div className="text-3xl font-bold mb-6">₹2,999</div>
          <ul className="space-y-2 mb-8">
            <li>✓ All ITR types</li>
            <li>✓ GST filing</li>
            <li>✓ Priority support</li>
            <li>✓ CA consultation</li>
          </ul>
          <Link to="/register">
            <Button className="w-full" variant="default">Get Started</Button>
          </Link>
        </div>

        <div className="border rounded-lg p-8">
          <h3 className="text-2xl font-bold mb-4">Enterprise</h3>
          <p className="text-gray-600 mb-6">For large organizations</p>
          <div className="text-3xl font-bold mb-6">Custom</div>
          <ul className="space-y-2 mb-8">
            <li>✓ Unlimited filings</li>
            <li>✓ Dedicated CA</li>
            <li>✓ 24/7 support</li>
            <li>✓ Custom solutions</li>
          </ul>
          <Link to="/contact">
            <Button className="w-full" variant="outline">Contact Us</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
