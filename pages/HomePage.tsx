import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  CheckCircle, 
  Users, 
  Award, 
  Cpu, 
  HeartHandshake,
  Briefcase,
  Laptop,
  GraduationCap,
  Rocket,
  Building,
  Building2,
  Heart,
  FileText,
  Calculator,
  ShieldCheck,
  Star
} from 'lucide-react'
import { Button } from '../components/ui/Button'

const iconMap = {
  Briefcase,
  Laptop,
  GraduationCap,
  Rocket,
  Building,
  Building2,
  Heart,
}

const APP_CONFIG = {
  name: "eTaxMentor",
  tagline: "Expert Tax Solutions for Modern India",
  description: "All-in-one platform trusted by 10,000+ for seamless ITR filing, GST compliance, TDS, Form 16, and business structuring."
}

const PRICING_PLANS = [
  {
    name: "Basic ITR",
    price: "₹999",
    features: ["ITR-1 Filing", "Basic Income Sources", "Form 16 Support", "Email Support"]
  },
  {
    name: "Standard ITR", 
    price: "₹1,999",
    features: ["ITR-2/3 Filing", "Capital Gains", "Multiple Income Sources", "CA Assistance", "Priority Support"]
  },
  {
    name: "Premium ITR",
    price: "₹3,999", 
    features: ["All ITR Forms", "Business Income", "Tax Planning", "Dedicated CA", "Phone Support", "Quick Filing"]
  }
]

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer",
    content: "eTaxMentor made my ITR filing so simple. The CA assistance was invaluable!",
    rating: 5
  },
  {
    name: "Priya Patel",
    role: "Business Owner", 
    content: "Best platform for GST compliance. Saved me hours of paperwork.",
    rating: 5
  },
  {
    name: "Amit Kumar",
    role: "Consultant",
    content: "Professional service with expert guidance. Highly recommended!",
    rating: 5
  }
]

const TARGET_AUDIENCE = [
  { icon: "Briefcase", title: "Salaried Professionals", description: "ITR-1 filing with Form 16" },
  { icon: "Laptop", title: "Freelancers & Consultants", description: "Multiple income sources" },
  { icon: "GraduationCap", title: "Students", description: "Tax education & filing" },
  { icon: "Rocket", title: "Startups", description: "Business registration & compliance" },
  { icon: "Building", title: "Small Businesses", description: "GST & TDS compliance" },
  { icon: "Building2", title: "Large Enterprises", description: "Complex tax structuring" },
  { icon: "Heart", title: "Senior Citizens", description: "Special tax benefits" }
]

export function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {APP_CONFIG.tagline}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              {APP_CONFIG.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/who-should-file-itr">
                <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
                  File ITR Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>

              
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-900">
                  Talk to CA Expert
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-900">10,000+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-900">50+</div>
              <div className="text-gray-600">CA Experts</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-900">4.9/5</div>
              <div className="text-gray-600">Rating</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-900">99%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <FileText className="h-12 w-12 text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">ITR Filing</h3>
              <p className="text-gray-600">All ITR forms with expert guidance</p>
            </div>
            <div className="text-center p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <Calculator className="h-12 w-12 text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">GST Compliance</h3>
              <p className="text-gray-600">GST registration & returns filing</p>
            </div>
            <div className="text-center p-6 rounded-lg border hover:shadow-lg transition-shadow">
              <ShieldCheck className="h-12 w-12 text-blue-900 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Tax Planning</h3>
              <p className="text-gray-600">Optimize your tax structure</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Who We Help</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TARGET_AUDIENCE.map((audience, index) => {
              const IconComponent = iconMap[audience.icon as keyof typeof iconMap]
              return (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-lg bg-white">
                  <div className="flex-shrink-0">
                    <IconComponent className="h-8 w-8 text-blue-900" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{audience.title}</h3>
                    <p className="text-gray-600 text-sm">{audience.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan, index) => (
              <div key={index} className={`rounded-lg border p-8 ${index === 1 ? 'border-blue-900 shadow-lg' : ''}`}>
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold mb-6">{plan.price}</div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/pricing">
                  <Button className="w-full">Choose Plan</Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Clients Say</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to File Your Taxes?</h2>
          <p className="text-xl mb-8 text-blue-100">Join thousands of satisfied clients</p>
          <Link to="/register">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
