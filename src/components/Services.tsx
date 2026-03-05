import React from 'react';
import { motion } from 'motion/react';
import { Code, Megaphone, Lightbulb, Smartphone, BarChart, Search } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Website Development",
      description: "Custom, responsive websites built with the latest technologies to ensure speed, security, and scalability.",
      icon: <Code className="text-primary" size={32} />,
      color: "blue"
    },
    {
      title: "Facebook Advertising",
      description: "Targeted ad campaigns designed to reach your ideal audience and maximize your return on investment.",
      icon: <Megaphone className="text-blue-600" size={32} />,
      color: "indigo"
    },
    {
      title: "IT Consulting",
      description: "Strategic advice on technology implementation to streamline your business processes and improve efficiency.",
      icon: <Lightbulb className="text-yellow-500" size={32} />,
      color: "yellow"
    },
    {
      title: "Mobile Optimization",
      description: "Ensuring your digital presence is flawless on all devices, with a focus on mobile-first design and performance.",
      icon: <Smartphone className="text-purple-500" size={32} />,
      color: "purple"
    },
    {
      title: "Digital Marketing Strategy",
      description: "Comprehensive marketing plans that integrate SEO, social media, and content to grow your brand online.",
      icon: <BarChart className="text-green-500" size={32} />,
      color: "green"
    },
    {
      title: "SEO Optimization",
      description: "Improving your search engine rankings to drive organic traffic and increase your visibility to potential customers.",
      icon: <Search className="text-red-500" size={32} />,
      color: "red"
    }
  ];

  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4 text-slate-900 dark:text-white">
            My <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            I provide a wide range of digital services to help businesses thrive in the modern technological landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 bg-slate-50 dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
            >
              <div className="mb-8 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm inline-block group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
