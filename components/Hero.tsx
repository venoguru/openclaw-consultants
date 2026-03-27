import { ArrowRight, Zap, Shield, Users } from 'lucide-react'

export default function Hero() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Turn Your Business Into An{' '}
            <span className="text-primary-600">Automated</span>{' '}
            <span className="text-secondary-600">Money Machine</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-10 max-w-3xl mx-auto">
            We implement OpenClaw AI agents to automate your operations, scale revenue, 
            and free you from repetitive tasks. Stop working IN your business, start working ON it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#contact" className="btn-primary text-lg px-8 py-4">
              Book Free Strategy Call
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </a>
            <a href="#pricing" className="btn-secondary text-lg px-8 py-4">
              See Pricing Plans
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Zap className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Automation</h3>
              <p className="text-gray-600">
                AI agents work around the clock handling customer inquiries, sales, and operations.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Shield className="h-6 w-6 text-secondary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Implementation</h3>
              <p className="text-gray-600">
                We handle the technical complexity so you get working automation, not headaches.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg border">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Proven Results</h3>
              <p className="text-gray-600">
                Case studies showing 3-5x efficiency gains and 30%+ revenue growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}