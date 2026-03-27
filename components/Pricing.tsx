import { Check, Star } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$299",
      period: "/month",
      description: "Perfect for getting started with OpenClaw automation",
      features: [
        "OpenClaw setup & configuration",
        "2 skills installation",
        "Basic automation setup",
        "Email support",
        "Monthly optimization review",
        "Standard onboarding"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Professional",
      price: "$799",
      period: "/month",
      description: "Complete business automation solution",
      features: [
        "Everything in Basic",
        "Custom skill development (up to 3/month)",
        "API integrations (Facebook, Stripe, etc.)",
        "Weekly optimization calls (30 min)",
        "Priority support (4-hour response)",
        "Performance dashboard",
        "Custom reporting",
        "Advanced onboarding"
      ],
      cta: "Most Popular",
      popular: true
    },
    {
      name: "Enterprise",
      price: "$2,499",
      period: "/month",
      description: "Multi-business automation & dedicated support",
      features: [
        "Everything in Professional",
        "Multi-business automation",
        "Team training (up to 5 team members)",
        "Custom dashboard development",
        "Dedicated support agent",
        "Monthly strategy sessions (2 hours)",
        "Unlimited custom skill development",
        "24/7 emergency support",
        "White-label options",
        "Custom SLA agreements"
      ],
      cta: "Contact Sales",
      popular: false
    }
  ]

  return (
    <section id="pricing" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the plan that matches your automation needs. All plans include setup and ongoing support.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`bg-white rounded-2xl shadow-lg border overflow-hidden ${
                plan.popular ? 'ring-2 ring-primary-600 relative' : ''
              }`}
            >
              {plan.popular && (
                <div className="bg-primary-600 text-white text-center py-2 font-semibold">
                  <Star className="inline h-4 w-4 mr-2" />
                  Most Popular
                </div>
              )}
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {plan.name}
                </h3>
                
                <div className="mb-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                
                <p className="text-gray-600 mb-6">
                  {plan.description}
                </p>
                
                <a 
                  href="#contact" 
                  className={`block text-center py-3 px-6 rounded-lg font-semibold mb-8 ${
                    plan.popular 
                      ? 'btn-primary' 
                      : 'bg-gray-900 hover:bg-gray-800 text-white'
                  }`}
                >
                  {plan.cta}
                </a>
                
                <ul className="space-y-4">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">
            All plans include a 14-day money-back guarantee. No long-term contracts required.
          </p>
          <div className="inline-flex items-center space-x-4 text-sm text-gray-500">
            <span>✓ Free discovery call</span>
            <span>•</span>
            <span>✓ No setup fees</span>
            <span>•</span>
            <span>✓ Cancel anytime</span>
          </div>
        </div>
      </div>
    </section>
  )
}