import React from 'react';
import { Check, Zap, Crown, Rocket } from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      price: 29,
      period: 'month',
      description: 'Perfect for beginners starting their coding journey',
      features: [
        'Access to 50+ courses',
        'Basic coding environment',
        'Community forum access',
        'Email support',
        'Mobile app access',
        'Basic certificates'
      ],
      popular: false,
      buttonText: 'Start Free Trial'
    },
    {
      name: 'Professional',
      icon: Crown,
      price: 79,
      period: 'month',
      description: 'Ideal for serious learners and career changers',
      features: [
        'Access to ALL courses',
        'Advanced IDE with debugging',
        'Priority support',
        'Live mentorship sessions',
        'Career coaching',
        'Industry-recognized certificates',
        'Job placement assistance',
        'Portfolio review'
      ],
      popular: true,
      buttonText: 'Get Started'
    },
    {
      name: 'Enterprise',
      icon: Rocket,
      price: 199,
      period: 'month',
      description: 'For teams and organizations',
      features: [
        'Everything in Professional',
        'Team management dashboard',
        'Custom learning paths',
        'Advanced analytics',
        'Dedicated account manager',
        'Custom certificates',
        'API access',
        'Enterprise SSO'
      ],
      popular: false,
      buttonText: 'Contact Sales'
    }
  ];

  return (
    <section className="py-20 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible pricing options to fit your learning style and budget. 
            All plans include lifetime access to purchased courses.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${
                plan.popular
                  ? 'border-orange-500 transform scale-105'
                  : 'border-gray-200 hover:border-orange-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    <plan.icon className="h-8 w-8" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>
                  
                  <div className="mb-6">
                    <span className="text-5xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:from-orange-600 hover:to-red-600'
                      : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center bg-blue-50 px-6 py-3 rounded-full">
            <span className="text-blue-800 font-medium">
              💡 All plans include a 14-day money-back guarantee
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;