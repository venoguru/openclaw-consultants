import { Settings, Code, Briefcase, GraduationCap } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <Settings className="h-8 w-8" />,
      title: "OpenClaw Setup & Configuration",
      description: "We handle installation, gateway setup, skills installation, and API integrations so you get a working system from day one.",
      features: [
        "Installation troubleshooting",
        "Gateway configuration",
        "Skills installation & setup",
        "API integrations",
        "Performance optimization"
      ]
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Custom Automation Development",
      description: "Build custom skills and workflows tailored to your business processes and revenue streams.",
      features: [
        "Custom skill creation",
        "Business workflow automation",
        "API integration scripting",
        "Scheduled task creation",
        "Performance monitoring"
      ]
    },
    {
      icon: <Briefcase className="h-8 w-8" />,
      title: "Business Implementation",
      description: "Complete turnkey automation of your business operations, from lead capture to revenue generation.",
      features: [
        "Facebook/Fiverr/Shopify automation",
        "Digital product creation systems",
        "Revenue stream automation",
        "Customer service automation",
        "Analytics & reporting"
      ]
    },
    {
      icon: <GraduationCap className="h-8 w-8" />,
      title: "Training & Support",
      description: "Train your team and get ongoing support to ensure your automation stays optimized and effective.",
      features: [
        "User training sessions",
        "Business strategy implementation",
        "Ongoing support & optimization",
        "Monthly strategy reviews",
        "Emergency support"
      ]
    }
  ]

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Comprehensive OpenClaw Services
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From setup to scaling, we provide everything you need to automate your business with OpenClaw.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border hover:shadow-xl transition-shadow duration-300">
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
  )
}