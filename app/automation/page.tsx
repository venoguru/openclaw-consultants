import Navbar from '@/components/Navbar'
import { Zap, RefreshCw, BarChart, Server, Cloud, Cpu } from 'lucide-react'
import PricingTable from '@/components/PricingTable'
import ContactForm from '@/components/ContactForm'

export default function AutomationPage() {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Workflow Automation",
      description: "Automate repetitive business processes with custom OpenClaw skills and integrations.",
      features: [
        "Custom skill development",
        "API integrations",
        "Data processing workflows",
        "Notification systems",
        "Error handling & logging"
      ]
    },
    {
      icon: <RefreshCw className="h-8 w-8" />,
      title: "Scheduled Tasks & Monitoring",
      description: "Set up automated tasks that run on schedule with performance monitoring and alerts.",
      features: [
        "Cron job scheduling",
        "Performance monitoring",
        "Alert systems",
        "Uptime monitoring",
        "Automated reports"
      ]
    },
    {
      icon: <BarChart className="h-8 w-8" />,
      title: "Analytics & Reporting",
      description: "Automated data collection, analysis, and reporting for business intelligence.",
      features: [
        "Data aggregation",
        "Custom dashboards",
        "Automated reporting",
        "KPIs tracking",
        "Insight generation"
      ]
    }
  ]

  const pricingPlans = [
    {
      name: "Basic Automation",
      price: "$499",
      period: "/month",
      description: "Essential automation for small businesses",
      features: [
        "Up to 5 automated workflows",
        "3 API integrations",
        "Basic monitoring",
        "Email support",
        "Monthly reports",
        "Up to 1,000 executions/month"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional Automation",
      price: "$1,299",
      period: "/month",
      description: "Comprehensive automation for growing businesses",
      features: [
        "Everything in Basic",
        "Up to 15 automated workflows",
        "10 API integrations",
        "Advanced monitoring",
        "Priority support (8-hour response)",
        "Weekly reports",
        "Up to 10,000 executions/month",
        "Custom dashboard"
      ],
      cta: "Most Popular",
      popular: true
    },
    {
      name: "Enterprise Automation",
      price: "$3,999",
      period: "/month",
      description: "Scalable automation for large organizations",
      features: [
        "Everything in Professional",
        "Unlimited workflows",
        "Unlimited API integrations",
        "Real-time monitoring",
        "24/7 emergency support",
        "Custom reporting",
        "Unlimited executions",
        "Dedicated automation engineer",
        "SLA guarantee"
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
                Automation-as-a-Service
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
                Outsource your automation needs with our managed OpenClaw service. We build, maintain, and optimize your automations so you can focus on growth.
              </p>
              <a href="#contact" className="btn-primary text-lg px-8 py-3">
                Start Automating Today
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Managed Automation Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive automation solutions tailored to your business needs.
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
                Subscription Plans
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Flexible monthly subscriptions for managed automation services.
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
                Automate Your Business Today
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Schedule a free consultation to discuss your automation needs.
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