import { Calendar, MessageSquare, Users, TrendingUp } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="section-padding bg-gradient-to-r from-primary-50 to-secondary-50">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Ready to Automate Your Business?
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                Book a free 30-minute strategy call with our OpenClaw experts. We'll analyze your business, 
                identify automation opportunities, and create a custom implementation plan.
              </p>
              
              <div className="space-y-6 mb-8">
                <div className="flex items-start">
                  <Calendar className="h-6 w-6 text-primary-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">30-Minute Strategy Session</h4>
                    <p className="text-gray-600">No sales pitch, just actionable automation strategies.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MessageSquare className="h-6 w-6 text-primary-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Custom Implementation Plan</h4>
                    <p className="text-gray-600">We'll map out exactly how to automate your specific business.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <TrendingUp className="h-6 w-6 text-primary-600 mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">ROI Analysis</h4>
                    <p className="text-gray-600">See the potential revenue impact before you commit.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="bg-gray-50 rounded-2xl p-8 border">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Book Your Free Call
                </h3>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="John Smith"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Business Type
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Select your business type</option>
                      <option value="ecommerce">E-commerce Store</option>
                      <option value="service">Service Business</option>
                      <option value="consulting">Consulting/Coaching</option>
                      <option value="agency">Marketing Agency</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Current Monthly Revenue
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option value="">Select revenue range</option>
                      <option value="0-10k">$0 - $10,000</option>
                      <option value="10k-50k">$10,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k+">$100,000+</option>
                    </select>
                  </div>
                </div>
                
                <button className="btn-primary w-full py-4 text-lg">
                  Schedule Free Strategy Call
                </button>
                
                <p className="text-sm text-gray-500 text-center mt-4">
                  We'll contact you within 24 hours to schedule your call.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 text-gray-600">
            <Users className="h-5 w-5" />
            <span>Join 50+ businesses already automating with OpenClaw</span>
          </div>
        </div>
      </div>
    </section>
  )
}