
import { Search, User, Calendar } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: Search,
      title: "AI-Powered Matching",
      description: "Our advanced AI analyzes your academic profile, preferences, and goals to find the most relevant scholarships and universities for you.",
      color: "text-primary-600"
    },
    {
      icon: User,
      title: "Personalized Dashboard",
      description: "Track your applications, deadlines, and progress all in one place. Get reminders and updates tailored to your journey.",
      color: "text-accent-600"
    },
    {
      icon: Calendar,
      title: "Smart Deadline Management",
      description: "Never miss an important deadline again. Our system sends timely reminders and helps you plan your application timeline.",
      color: "text-success-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How UniQuest AI Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform simplifies the scholarship and university search process with intelligent matching and personalized recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center group-hover:shadow-lg transition-shadow duration-300">
                  <feature.icon className={`h-10 w-10 ${feature.color}`} />
                </div>
                <div className={`absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center transform translate-x-8`}>
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Find Your Perfect Match?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of students who have already discovered their ideal scholarships and universities through our AI-powered platform.
            </p>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
