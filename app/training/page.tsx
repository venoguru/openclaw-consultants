import Navbar from '@/components/Navbar'
import { GraduationCap, Video, BookOpen, Users, Award, Target } from 'lucide-react'
import PricingTable from '@/components/PricingTable'
import ContactForm from '@/components/ContactForm'

export default function TrainingPage() {
  const services = [
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "OpenClaw Fundamentals",
      description: "Learn the basics of OpenClaw setup, configuration, and basic skill development.",
      features: [
        "OpenClaw architecture overview",
        "Installation & setup",
        "Basic skill creation",
        "API integration basics",
        "Troubleshooting common issues"
      ]
    },
    {
      icon: <Video className="h-8 w-8" />,
      title: "Advanced Skill Development",
      description: "Master custom skill creation, complex workflows, and advanced integrations.",
      features: [
        "Advanced skill architecture",
        "Complex workflow design",
        "External API integrations",
        "Error handling & debugging",
        "Performance optimization"
      ]
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Business Implementation",
      description: "Learn how to implement OpenClaw for specific business use cases and revenue streams.",
      features: [
        "Business process analysis",
        "Automation strategy",
        "ROI measurement",
        "Team training techniques",
        "Scaling automation"
      ]
    }
  ]

  const pricingPlans = [
    {
      name: "Self-Paced Learning",
      price: "$297",
      period: "/course",
      description: "Access to recorded courses and basic resources",
      features: [
        "Access to all course videos",
        "Downloadable resources",
        "Community forum access",
        "Certificate of completion",
        "Lifetime updates",
        "30-day money-back guarantee"
      ],
      cta: "Enroll Now",
      popular: false
    },
    {
      name: "Live Cohort",
      price: "$997",
      period: "/cohort",
      description: "Interactive live training with instructor support",
      features: [
        "Everything in Self-Paced",
        "Weekly live sessions",
        "Q&A with instructors",
        "Group projects",
        "Peer feedback",
        "Office hours",
        "Coaching sessions"
      ],
      cta: "Most Popular",
      popular: true
    },
    {
      name: "Enterprise Training",
      price: "$4,999",
      period: "/team",
      description: "Custom training for teams and organizations",
      features: [
        "Everything in Live Cohort",
        "Custom curriculum",
        "On-site or virtual training",
        "Team certification",
        "Dedicated instructor",
        "Custom case studies",
        "Post-training support"
      ],
      cta: "Contact for Quote",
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
                Training & Tutorials
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
                Master OpenClaw automation with our comprehensive training programs, from beginner to advanced levels.
              </p>
              <a href="#contact" className="btn-primary text-lg px-8 py-3">
                Explore Courses
              </a>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Training Programs
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive learning paths for individuals and teams.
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
                Training Options
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Choose the learning format that fits your needs and budget.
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
                Start Learning OpenClaw Today
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Get in touch to discuss training options for you or your team.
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