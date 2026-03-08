import React from 'react';
import '../styles/Pricing.css';

function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for getting started',
      features: [
        '1 Resume',
        'Basic templates',
        'Download as PDF',
        'Basic formatting',
        'Email support'
      ],
      highlighted: false,
      cta: 'Get Started'
    },
    {
      name: 'Professional',
      price: '$9.99',
      period: '/month',
      description: 'For serious job seekers',
      features: [
        'Unlimited resumes',
        'Premium templates',
        'ATS optimization',
        'Job optimizer',
        'Cover letter generator',
        'Priority support',
        'Download in 5 formats'
      ],
      highlighted: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Elite',
      price: '$19.99',
      period: '/month',
      description: 'All features included',
      features: [
        'Everything in Professional',
        'Interview prep',
        'ChatGPT integration',
        'CV optimization',
        'LinkedIn suggestions',
        'Phone support',
        'Portfolio builder',
        'Analytics dashboard'
      ],
      highlighted: false,
      cta: 'Start Free Trial'
    }
  ];

  return (
    <div className="pricing-container">
      <div className="pricing-header">
        <h1>💰 Simple & Transparent Pricing</h1>
        <p>Choose the plan that fits your needs</p>
      </div>

      <div className="pricing-grid">
        {plans.map((plan, index) => (
          <div key={index} className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}>
            {plan.highlighted && <div className="badge">Most Popular</div>}
            <h3>{plan.name}</h3>
            <div className="price">
              {plan.price}
              {plan.period && <span className="period">{plan.period}</span>}
            </div>
            <p className="description">{plan.description}</p>
            
            <button className={`btn-cta ${plan.highlighted ? 'btn-primary' : 'btn-secondary'}`}>
              {plan.cta}
            </button>

            <div className="features-list">
              <h4>Features:</h4>
              <ul>
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="pricing-faq">
        <h3>❓ Frequently asked questions</h3>
        <p>Have a question? <a href="#faqs">Check our FAQs</a></p>
      </div>
    </div>
  );
}

export default Pricing;
