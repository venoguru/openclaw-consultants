import Navbar from '@/components/Navbar'
import { Settings, Users, Target, BarChart, Shield, Zap } from 'lucide-react'
import PricingTable from '@/components/PricingTable'
import ContactForm from '@/components/ContactForm'

export default function ConsultingPage() {
  const services = [
    {
      icon: <Settings className="h-8 w-8" />,
      title: "OpenClaw Setup & Configuration",
      description: "Complete installation, gateway setup, skills installation, and API integrations for your OpenClaw deployment.",
      features: [
        "Installation troubleshooting",
        "Gateway configuration",
        "Skills installation & setup",
        "API integrations",
        "Performance optimization"
      ]
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Team Training & Onboarding",
      description: "Train your team to effectively use OpenClaw for daily operations and automation workflows.",
      features: [
        "Custom training sessions",
        "Documentation & playbooks",
        "Ongoing support",
        "Best practices sharing",
        "Q&A sessions"
      ]
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Strategic Consulting",
      description: "Develop a comprehensive automation strategy aligned with your business goals and revenue targets.",
      features: [
        "Business process analysis",
        "Automation roadmap",
        "ROI forecasting",
        "Implementation planning",
        "Performance metrics"
      ]
    }
  ]

  const pricingPlans = [
    {
      name: "Starter",
      price: "$1,499",
      period: "/project",
      description: "Perfect for small businesses starting with OpenClaw",
      features: [
        "OpenClaw setup & configuration",
        "5 skills installation",
        "Basic API integrations",
        "Team training (2 hours)",
        "30 days support",
        "Strategy session"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Growth",
      price: "$3,999",
      period: "/project",
      description: "Complete consulting package for growing businesses",
      features: [
        "Everything in Starter",
        "Custom skill development (2 skills)",
        "Advanced API integrations",
        "Team training (8 hours)",
        "90 days support",
        "Monthly strategy reviews",
        "Performance dashboard"
      ],
      cta: "Most Popular",
      popular: true
    },
    {
      name: "Enterprise",
      price: "$9,999",
      period: "/project",
      description: "End-to-end consulting for large organizations",
      features: [
        "Everything in Growth",
        "Unlimited custom skill development",
        "Multi-team training",
        "Dedicated consultant",
        "180 days support",
        "Weekly strategy sessions",
        "Custom reporting",
        "White-label solutions"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                OpenClaw Consulting & Agency Services
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
                Strategic implementation and ongoing management of OpenClaw AI agents for businesses seeking to automate operations and drive revenue.
              </p>
              <a href="#contact" className="btn-primary text-lg px-8 py-3">
                Book a Strategy Session
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Comprehensive Consulting Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From initial setup to ongoing optimization, we provide end-to-end OpenClaw consulting.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-lg border hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                    <div className="text-primary-600">
                      {service.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="flex-shrink-0 h-5 w-5 text-green-500 mr-3 mt-0.5">
                          ✓
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Consulting Packages
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the consulting package that matches your business needs.
              </p>
            </div>
            <PricingTable plans={pricingPlans} />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Start Your Automation Journey
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Schedule a free strategy session to discuss your OpenClaw consulting needs.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">© 2026 OpenClaw Consultants. All rights reserved.</p>
            <p className="text-gray-500 text-sm mt-2">Not affiliated with OpenClaw. We are independent consultants.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}