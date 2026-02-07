import React from 'react';
import Link from 'next/link';
import { FaBolt, FaTools, FaShoppingCart, FaRobot, FaStar } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-500 to-primary-700 text-white py-20">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6">
                Fix My Lights
              </h1>
              <p className="text-xl mb-8">
                Your trusted platform for professional electrician services. 
                Book skilled electricians instantly or shop quality electrical products.
              </p>
              <div className="flex gap-4">
                <Link href="/book-electrician" className="btn-primary bg-white text-primary-500 hover:bg-gray-100">
                  Book Electrician
                </Link>
                <Link href="/shop" className="btn-outline border-white text-white hover:bg-white hover:text-primary-500">
                  Shop Products
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://via.placeholder.com/500x400/f97316/ffffff?text=Electrician+At+Work" 
                alt="Electrician" 
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Fix My Lights?</h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="card text-center">
              <FaBolt className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quick Service</h3>
              <p className="text-gray-600">Get electricians at your doorstep within hours</p>
            </div>

            <div className="card text-center">
              <FaTools className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Verified Experts</h3>
              <p className="text-gray-600">All electricians are verified and skilled professionals</p>
            </div>

            <div className="card text-center">
              <FaStar className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Rated Service</h3>
              <p className="text-gray-600">Customer ratings ensure quality service every time</p>
            </div>

            <div className="card text-center">
              <FaRobot className="text-5xl text-primary-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">AI Assistant</h3>
              <p className="text-gray-600">Get instant electrical advice from our AI chatbot</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Home Wiring</h3>
              <p className="text-gray-600 mb-4">
                Complete home electrical wiring and rewiring services with safety guaranteed
              </p>
              <Link href="/book-electrician?service=wiring" className="text-primary-500 font-semibold">
                Book Now →
              </Link>
            </div>

            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">AC Installation & Repair</h3>
              <p className="text-gray-600 mb-4">
                Professional AC installation, maintenance, and repair services
              </p>
              <Link href="/book-electrician?service=ac" className="text-primary-500 font-semibold">
                Book Now →
              </Link>
            </div>

            <div className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-3">Appliance Repair</h3>
              <p className="text-gray-600 mb-4">
                Expert repair services for all electrical appliances and fixtures
              </p>
              <Link href="/book-electrician?service=repair" className="text-primary-500 font-semibold">
                Book Now →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="font-semibold mb-2">Select Service</h3>
              <p className="text-gray-600 text-sm">Choose the electrical service you need</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="font-semibold mb-2">Pick Electrician</h3>
              <p className="text-gray-600 text-sm">Browse and select from verified electricians</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="font-semibold mb-2">Book & Pay</h3>
              <p className="text-gray-600 text-sm">Schedule appointment and pay online or cash</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-500 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="font-semibold mb-2">Get Service</h3>
              <p className="text-gray-600 text-sm">Electrician arrives and completes the work</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-500 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Fix Your Electrical Issues?</h2>
          <p className="text-xl mb-8">Join thousands of satisfied customers</p>
          <div className="flex gap-4 justify-center">
            <Link href="/register" className="btn-primary bg-white text-primary-500 hover:bg-gray-100">
              Sign Up Now
            </Link>
            <Link href="/electrician/register" className="btn-outline border-white text-white hover:bg-white hover:text-primary-500">
              Register as Electrician
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
