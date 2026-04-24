import React from 'react';
import { Link } from 'react-router';
import { Calendar, Users, Clock, Award } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-blue-600">UniEvent</span>
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Your Ultimate College Event Management Platform
          </p>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
            Create, manage, and discover exciting college events all in one place.
            Join thousands of students making campus life more vibrant!
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg text-lg font-semibold"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-50 transition shadow-lg text-lg font-semibold border-2 border-blue-600"
            >
              Login
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-20 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Calendar className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Event Creation</h3>
            <p className="text-gray-600">
              Create and manage college events in just a few clicks
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Users className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Connect Students</h3>
            <p className="text-gray-600">
              Bring your college community together through events
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Clock className="w-12 h-12 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-time Updates</h3>
            <p className="text-gray-600">
              Stay updated with the latest events and announcements
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="flex justify-center mb-4">
              <Award className="w-12 h-12 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Track Everything</h3>
            <p className="text-gray-600">
              Keep track of all your events and participation
            </p>
          </div>
        </div>

        {/* About Section */}
        <div className="mt-20 bg-white rounded-lg shadow-lg p-8 md:p-12 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            About UniEvent
          </h2>
          <p className="text-gray-700 text-lg text-center mb-4">
            UniEvent is a comprehensive event management platform designed specifically
            for college students and administrators. Our mission is to make organizing
            and discovering campus events effortless and engaging.
          </p>
          <p className="text-gray-700 text-lg text-center">
            Built with modern web technologies, UniEvent provides a seamless experience
            for creating, managing, and participating in college events.
          </p>
        </div>
      </div>
    </div>
  );
}
