import React from 'react'

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About eTaxMentor</h1>
        <p className="text-xl text-gray-600 mb-8">
          Your trusted partner for tax filing and compliance
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mt-12">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600 mb-6">
            To make tax filing simple, accessible, and stress-free for every Indian citizen and business. 
            We combine technology with expert knowledge to provide the best tax solutions.
          </p>
          
          <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Expert CA assistance</li>
            <li>• Secure and confidential</li>
            <li>• Affordable pricing</li>
            <li>• 24/7 support</li>
            <li>• Easy-to-use platform</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-6">
            Founded in 2020, eTaxMentor has helped over 50,000 individuals and businesses file their taxes 
            accurately and on time. Our team of experienced CAs and tax experts ensure maximum compliance 
            and tax savings for our clients.
          </p>
          
          <h2 className="text-2xl font-bold mb-4">Our Values</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• Integrity and transparency</li>
            <li>• Customer-first approach</li>
            <li>• Continuous innovation</li>
            <li>• Excellence in service</li>
          </ul>
        </div>
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-3xl font-bold mb-8">Our Team</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {['CA Expert', 'Tax Advisor', 'Support Specialist', 'Tech Lead'].map((role) => (
            <div key={role} className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
              <h3 className="font-semibold">{role}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
