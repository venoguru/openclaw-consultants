import { Check, Star } from 'lucide-react'

interface PricingPlan {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  popular: boolean
}

interface PricingTableProps {
  plans: PricingPlan[]
}

export default function PricingTable({ plans }: PricingTableProps) {
  return (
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
  )
}