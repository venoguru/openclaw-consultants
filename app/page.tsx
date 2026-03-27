import { Settings, Zap, GraduationCap, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function Home() {
  const verticals = [
    {
      icon: <Settings className="h-10 w-10" />,
      title: "OpenClaw Consulting & Agency",
      description: "Strategic implementation and ongoing management of OpenClaw AI agents for businesses seeking to automate operations and drive revenue.",
      features: [
        "OpenClaw setup & configuration",
        "Team training & onboarding",
        "Strategic consulting",
        "Ongoing management"
      ],
      link: "/consulting",
      cta: "Explore Consulting"
    },
    {
      icon: <Zap className="h-10 w-10" />,
      title: "Automation-as-a-Service",
      description: "Outsource your automation needs with our managed OpenClaw service. We build, maintain, and optimize your automations so you can focus on growth.",
      features: [
        "Workflow automation",
        "Scheduled tasks & monitoring",
        "Analytics & reporting",
        "Managed service"
      ],
      link: "/automation",
      cta: "Explore Automation"
    },
    {
      icon: <GraduationCap className="h-10 w-10" />,
      title: "Training & Tutorials",
      description: "Master OpenClaw automation with our comprehensive training programs, from beginner to advanced levels.",
      features: [
        "OpenClaw fundamentals",
        "Advanced skill development",
        "Business implementation",
        "Certification"
      ],
      link: "/training",
      cta: "Explore Training"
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
                OpenClaw Consultants
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
                Transform your business with AI automation. We provide consulting, managed services, and training for OpenClaw—the open-source AI agent platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#verticals" className="btn-primary text-lg px-8 py-3">
                  Explore Services
                </a>
                <a href="#contact" className="btn-secondary text-lg px-8 py-3">
                  Book a Call
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Verticals Section */}
        <section id="verticals" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Business Verticals
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Three specialized services to meet your OpenClaw automation needs.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {verticals.map((vertical, index) => (
                <div key={index} className="bg-gray-50 p-8 rounded-2xl shadow-lg border hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
                  <div className="w-20 h-20 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                    <div className="text-primary-600">
                      {vertical.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {vertical.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 flex-grow">
                    {vertical.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {vertical.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="flex-shrink-0 h-5 w-5 text-green-500 mr-3 mt-0.5">
                          ✓
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Link 
                    href={vertical.link}
                    className="mt-auto inline-flex items-center justify-center btn-primary w-full"
                  >
                    {vertical.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Unified Pricing Preview */}
        <section id="pricing" className="section-padding bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Transparent Pricing Across All Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From one-time projects to monthly subscriptions, we offer clear pricing for every need.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-lg border">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Consulting</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$1,499</span>
                  <span className="text-gray-600">/project</span>
                </div>
                <p className="text-gray-600 mb-6">Strategic implementation projects</p>
                <Link href="/consulting#pricing" className="btn-secondary w-full text-center">
                  View Plans
                </Link>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border ring-2 ring-primary-600 relative">
                <div className="bg-primary-600 text-white text-center py-2 font-semibold absolute -top-4 left-1/2 transform -translate-x-1/2 px-6 rounded-full">
                  Most Popular
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Automation</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$1,299</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <p className="text-gray-600 mb-6">Managed automation service</p>
                <Link href="/automation#pricing" className="btn-primary w-full text-center">
                  View Plans
                </Link>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg border">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Training</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">$997</span>
                  <span className="text-gray-600">/cohort</span>
                </div>
                <p className="text-gray-600 mb-6">Live cohort training</p>
                <Link href="/training#pricing" className="btn-secondary w-full text-center">
                  View Courses
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section id="contact" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Ready to Automate Your Business?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              Schedule a free discovery call to discuss your automation needs and get a customized plan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:consulting@openclawsconsultants.com" className="btn-primary text-lg px-8 py-3">
                Email Us
              </a>
              <a href="https://calendly.com/openclawsconsultants" target="_blank" rel="noopener noreferrer" className="btn-secondary text-lg px-8 py-3">
                Book a Call
              </a>
            </div>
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