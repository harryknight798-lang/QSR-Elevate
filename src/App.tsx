import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Maximize, Minimize, 
  Timer, Settings, Smartphone, Users, Leaf,
  TrendingUp, Heart, Tag, Coffee, Store,
  Map, PieChart, Handshake, Target, ArrowRight,
  MessageSquare, CheckCircle2, Search, MapPin, Clock, Route, Home, Utensils, XCircle, X
} from 'lucide-react';

const Slide1 = () => (
  <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
    <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-10 flex justify-between items-center shadow-lg">
      <div>
        <div className="mb-2 p-2 bg-white/10 rounded-lg backdrop-blur-sm border border-white/20 inline-block">
          <h3 className="text-xs font-bold tracking-widest uppercase text-blue-200">Britvic Elevate</h3>
        </div>
        <h1 className="text-4xl font-bold leading-tight">Independent QSR Sector & Growth Opportunity</h1>
        <p className="text-xl font-light text-blue-100">Harry Knight | BDE Presentation</p>
      </div>
      <div className="hidden lg:block">
        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20">
          <Store className="w-10 h-10 text-white" />
        </div>
      </div>
    </div>
    
    <div className="grid grid-cols-2 gap-8 p-10 flex-grow items-center">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-800 border-l-4 border-blue-600 pl-4 mb-6">Defining the Sector</h2>
        {[
          { title: "Service Model", icon: Timer },
          { title: "Economics", icon: TrendingUp },
          { title: "Operations", icon: Settings },
          { title: "Ownership", icon: Users }
        ].map((item, i) => (
          <div key={i} className="flex items-start group bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mr-6 flex-shrink-0 group-hover:bg-blue-600 transition-colors">
              <item.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <div className="flex items-center h-12">
              <h3 className="font-bold text-slate-800 text-xl">{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-blue-900 rounded-3xl shadow-xl p-10 text-white relative overflow-hidden h-full flex flex-col justify-center">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full -z-0"></div>
        <h3 className="text-2xl font-bold mb-6 relative z-10 flex items-center">
          <Target className="w-6 h-6 mr-3 text-blue-400" /> The BDE Perspective
        </h3>
        <p className="text-xl leading-relaxed relative z-10 italic">
          "Independent QSRs are the engine room of the high-street. Success is built on <span className="text-blue-400 font-bold underline decoration-blue-400/30 underline-offset-4">Speed</span>, <span className="text-blue-400 font-bold underline decoration-blue-400/30 underline-offset-4">Repeat Customers</span>, and <span className="text-blue-400 font-bold underline decoration-blue-400/30 underline-offset-4">Operational Efficiency</span>."
        </p>
      </div>
    </div>
  </div>
);

const Slide2 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">How QSRs Operate & What Customers Want</h2>
    <div className="grid grid-cols-2 gap-12 flex-grow">
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <Clock className="w-8 h-8 text-blue-600 mr-3" /> Operational Realities
          </h3>
          <ul className="space-y-4">
            <li className="flex items-center text-xl text-slate-700">
              <CheckCircle2 className="w-6 h-6 text-blue-500 mr-4" /> Peak trading at lunch & evenings
            </li>
            <li className="flex items-center text-xl text-slate-700">
              <CheckCircle2 className="w-6 h-6 text-blue-500 mr-4" /> Efficiency and accuracy drive profit
            </li>
            <li className="flex items-center text-xl text-slate-700">
              <CheckCircle2 className="w-6 h-6 text-blue-500 mr-4" /> Delivery platforms growing rapidly
            </li>
          </ul>
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-blue-600 p-8 rounded-2xl shadow-lg text-white h-full flex flex-col justify-center">
        <h3 className="text-3xl font-bold mb-8 flex items-center">
          <Heart className="w-10 h-10 text-blue-200 mr-4" /> Customer Demands
        </h3>
        <ul className="space-y-6">
          <li className="flex items-center text-2xl font-bold">
            <Tag className="w-8 h-8 text-blue-300 mr-4" /> Value & Speed
          </li>
          <li className="flex items-center text-2xl font-bold">
            <Leaf className="w-8 h-8 text-blue-300 mr-4" /> Low & No Sugar
          </li>
        </ul>
      </div>
      </div>
    </div>
  </div>
);

const Slide3 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Why Drinks Matter in QSR</h2>
    <div className="grid grid-cols-3 gap-8 flex-grow">
      {[
        { title: "High Margin", icon: TrendingUp, color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
        { title: "Meal Deal Value", icon: Tag, color: "bg-blue-50 text-blue-600 border-blue-100" },
        { title: "Impulse Growth", icon: Heart, color: "bg-rose-50 text-rose-600 border-rose-100" },
        { title: "Upselling", icon: Target, color: "bg-purple-50 text-purple-600 border-purple-100" },
        { title: "Customer Choice", icon: Users, color: "bg-orange-50 text-orange-600 border-orange-100" }
      ].map((item, i) => (
        <div key={i} className={`p-8 rounded-2xl border-2 shadow-sm flex flex-col items-center justify-center text-center ${item.color}`}>
          <item.icon className="w-16 h-16 mb-4" />
          <h3 className="text-2xl font-bold">{item.title}</h3>
        </div>
      ))}
      <div className="col-span-1 bg-blue-600 rounded-2xl p-8 text-white flex flex-col justify-center items-center text-center shadow-lg">
        <h3 className="text-3xl font-bold">Key Message</h3>
      </div>
    </div>
  </div>
);

const Slide4 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Case Study: Pizza 2 Night Twickenham</h2>
    <div className="grid grid-cols-2 gap-12 flex-grow">
      <div className="flex flex-col justify-center space-y-6">
        <ul className="space-y-6">
          <li className="flex items-start text-xl text-slate-700">
            <Store className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <span className="font-bold">Independent Pizza & Calzone takeaway</span>
          </li>
          <li className="flex items-start text-xl text-slate-700">
            <Utensils className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <span className="font-bold">Pizzas, Calzones, Sides & Desserts</span>
          </li>
          <li className="flex items-start text-xl text-slate-700">
            <Coffee className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <span className="font-bold">Pepsi, Fanta, Coke, Diet Coke, Dr Pepper, Water</span>
          </li>
          <li className="flex items-start text-xl text-slate-700">
            <Users className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0 mt-1" />
            <span className="font-bold">Roughly 10% drink attachment rate</span>
          </li>
        </ul>
      </div>
      <div className="bg-slate-200 rounded-2xl overflow-hidden relative shadow-md border border-slate-300">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2486.444701234567!2d-0.3289096!3d51.4479318!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48760c61a47124b5%3A0x3b118f679b18c3dd!2sPizza%202%20Night%20Twickenham!5e0!3m2!1sen!2suk!4v1708605000000!5m2!1sen!2suk" 
          className="absolute inset-0 w-full h-full border-0" 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Pizza 2 Night Twickenham Location"
        ></iframe>
      </div>
    </div>
  </div>
);

const Slide5 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Implementation Strategy: Pizza 2 Night</h2>
    <div className="grid grid-cols-3 gap-8 flex-grow">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-6">
          <Maximize className="w-10 h-10 text-blue-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">Fridge Optimization</h3>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
          <Utensils className="w-10 h-10 text-orange-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">Menu Engineering</h3>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mb-6">
          <Target className="w-10 h-10 text-purple-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-800">Impulse Triggers</h3>
      </div>

      <div className="col-span-3 bg-blue-900 rounded-2xl p-8 text-white flex items-center justify-center shadow-xl">
        <p className="text-3xl font-bold">Target: 25% Attachment Rate</p>
      </div>
    </div>
  </div>
);

const Slide6 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Step-by-Step Execution & Impact</h2>
    <div className="grid grid-cols-3 gap-8 flex-grow">
      <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
        <h3 className="text-3xl font-bold text-slate-800 mb-6">Quick Wins</h3>
        <div className="w-full h-1 bg-blue-600 rounded-full"></div>
      </div>

      <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
        <h3 className="text-3xl font-bold text-slate-800 mb-6">Integration</h3>
        <div className="w-full h-1 bg-blue-600 rounded-full"></div>
      </div>

      <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center">
        <h3 className="text-3xl font-bold text-slate-800 mb-6">Habit</h3>
        <div className="w-full h-1 bg-blue-600 rounded-full"></div>
      </div>

      <div className="col-span-3 flex justify-center mt-4">
        <div className="flex items-center space-x-8 bg-white px-12 py-6 rounded-full shadow-lg border border-slate-100">
           <div className="flex flex-col items-center">
             <span className="text-slate-400 text-xs uppercase font-bold">Current</span>
             <span className="text-2xl font-bold text-slate-400">10%</span>
           </div>
           <div className="w-24 h-1 bg-slate-200 rounded-full relative">
             <div className="absolute inset-y-0 left-0 bg-blue-600 rounded-full" style={{ width: '100%' }}></div>
             <ChevronRight className="absolute right-0 top-1/2 -translate-y-1/2 text-blue-600 w-6 h-6 translate-x-1/2" />
           </div>
           <div className="flex flex-col items-center">
             <span className="text-blue-600 text-xs uppercase font-bold">Target</span>
             <span className="text-4xl font-bold text-blue-600">25%</span>
           </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide7 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Consultative Selling Process</h2>
    <div className="grid grid-cols-2 gap-12 flex-grow">
      <div className="space-y-6">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col justify-center">
          <h3 className="text-3xl font-bold text-slate-800 mb-10 flex items-center">
            <Search className="w-10 h-10 text-blue-600 mr-4" /> Pizza 2 Night Gaps
          </h3>
          <ul className="space-y-6 text-2xl font-bold text-slate-700">
            <li className="flex items-center">
              <XCircle className="w-8 h-8 text-red-500 mr-4" /> 10% Attachment
            </li>
            <li className="flex items-center">
              <XCircle className="w-8 h-8 text-red-500 mr-4" /> Range Gap
            </li>
            <li className="flex items-center">
              <XCircle className="w-8 h-8 text-red-500 mr-4" /> Visibility Gap
            </li>
            <li className="flex items-center">
              <CheckCircle2 className="w-8 h-8 text-green-500 mr-4" /> Supply Chain
            </li>
          </ul>
        </div>
        <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
          <p className="text-lg font-bold text-blue-800">
            Goal: Transition from "Passive Supplier" to "Growth Partner"
          </p>
        </div>
      </div>
      <div className="bg-blue-600 p-8 rounded-2xl shadow-lg text-white flex flex-col justify-center">
        <h3 className="text-2xl font-bold mb-6">Strategic Execution</h3>
        <div className="space-y-3">
          {[
            "Identifying high-potential outlets",
            "Researching attachment & supplier mix",
            "Building rapport with the owner",
            "Showcasing Pepsi Max & demand",
            "Addressing visibility & POS",
            "Securing the trial bundle order",
            "Post-trial review & long-term growth"
          ].map((step, i) => (
            <div key={i} className="flex items-center text-lg">
              <div className="w-2 h-2 rounded-full bg-blue-300 mr-4"></div>
              {step}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Slide8 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Efficient Territory Planning</h2>
    <div className="grid grid-cols-12 gap-8 flex-grow">
      <div className="col-span-5 flex flex-col space-y-8 justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-3xl font-bold text-blue-800 mb-6 flex items-center">
            <Route className="w-10 h-10 mr-4" /> 14 Visits Per Day
          </h3>
          <div className="space-y-4 text-2xl font-bold text-slate-700">
            <p>Geographic Clustering</p>
            <p>Furthest First Strategy</p>
            <p>Work Back Toward Base</p>
          </div>
        </div>
      </div>

      <div className="col-span-7 bg-slate-200 rounded-2xl overflow-hidden relative shadow-md border border-slate-300">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d39785.123!2d-0.3682683!3d51.4544584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1schicken%20shops%20near%20twickenham!5e0!3m2!1sen!2suk!4v1708605000000!5m2!1sen!2suk" 
          className="absolute inset-0 w-full h-full border-0 opacity-70 grayscale" 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Twickenham Territory Map"
        ></iframe>
        
        <div className="absolute inset-0 z-10 pointer-events-none">
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <path 
              d="M 80% 15% L 65% 30% L 50% 55% L 35% 70% L 15% 85%" 
              fill="none" 
              stroke="#2563eb" 
              strokeWidth="4" 
              strokeDasharray="8 8" 
              className="opacity-80 drop-shadow-md" 
            />
          </svg>
          <div className="absolute top-[15%] left-[80%] -translate-x-1/2 -translate-y-full flex flex-col items-center">
            <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-1 shadow-lg whitespace-nowrap">Start (Furthest)</span>
            <MapPin className="text-blue-600 w-10 h-10 fill-blue-100 drop-shadow-lg" />
          </div>
          <div className="absolute top-[85%] left-[15%] -translate-x-1/2 -translate-y-full flex flex-col items-center">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-1 shadow-lg whitespace-nowrap">Home / Base</span>
            <Home className="text-red-600 w-10 h-10 fill-red-100 drop-shadow-lg" />
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Slide9 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Britvic Brands for Independent QSR</h2>
    <div className="grid grid-cols-2 gap-12 flex-grow">
      <div className="space-y-4">
        {[
          { brand: "Pepsi Max", color: "bg-black text-white", border: "border-black" },
          { brand: "7UP Free", color: "bg-green-500 text-white", border: "border-green-500" },
          { brand: "Tango", color: "bg-orange-500 text-white", border: "border-orange-500" },
          { brand: "Lipton Ice Tea", color: "bg-yellow-400 text-slate-900", border: "border-yellow-400" },
          { brand: "Rockstar Energy", color: "bg-yellow-500 text-black", border: "border-yellow-500" }
        ].map((item, i) => (
          <div key={i} className={`flex items-center p-6 rounded-xl border-l-8 ${item.border} bg-white shadow-sm`}>
            <div className={`px-8 py-4 rounded-lg font-bold text-2xl whitespace-nowrap ${item.color}`}>
              {item.brand}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col space-y-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 flex flex-col justify-center flex-grow">
          <h3 className="text-3xl font-bold text-slate-800 mb-8">Why These Brands Win</h3>
          <ul className="space-y-6">
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Recognised Brands
            </li>
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Meal Deal Integration
            </li>
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Repeat Purchase Quality
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

const Slide10 = () => (
  <div className="flex flex-col h-full bg-slate-50 p-12">
    <h2 className="text-4xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-4 inline-block self-start">Presentation Summary</h2>
    <div className="grid grid-cols-2 gap-8 flex-grow">
      <div className="space-y-6">
        <div className="bg-white p-10 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col justify-center">
          <h3 className="text-3xl font-bold text-blue-800 mb-8">Key Takeaways</h3>
          <ul className="space-y-6">
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Speed & Volume
            </li>
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Consultative Selling
            </li>
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Territory Efficiency
            </li>
            <li className="flex items-center text-2xl font-bold text-slate-700">
              <CheckCircle2 className="w-8 h-8 text-blue-600 mr-4" /> Brand Power
            </li>
          </ul>
        </div>
      </div>
      <div className="bg-blue-900 rounded-3xl p-10 text-white flex flex-col justify-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <h3 className="text-4xl font-bold mb-8">Final Message</h3>
        <p className="text-3xl font-bold leading-relaxed italic border-l-8 border-blue-400 pl-8">
          "Increasing spend per customer while keeping service simple."
        </p>
        <div className="mt-16 flex items-center space-x-6">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <Handshake className="w-8 h-8 text-white" />
          </div>
          <span className="text-3xl font-bold tracking-wide uppercase text-blue-200">Britvic Elevate</span>
        </div>
      </div>
    </div>
  </div>
);

const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10];

const speakerNotes = [
  "Good morning everyone. I’m Harry Knight, and today I’m walking you through the Independent QSR sector—the high-volume, low-margin engine room of our high streets. These businesses prioritize speed, convenience, and operational efficiency. Because they are independently owned, the owner is the key decision-maker, and they care about moving people through the queue as fast as possible. Success here is built on repeat customers and maximizing every transaction.",
  "To win in this sector, you have to understand the operational realities. Trading peaks sharply at lunch and in the evenings, meaning every second counts. With delivery platforms growing rapidly, accuracy and speed are what drive profit. On the consumer side, we’re seeing a massive shift. Customers still want value and speed, but there’s an increasing demand for low and no-sugar options. Since these operators rely on quick transactions, the most effective way for them to grow is by increasing the spend per order—and that’s where we come in.",
  "Now, why do drinks matter so much? Simply put, they are the highest-margin category in the building. They aren't just an add-on; they drive the perceived value of meal deals and encourage high-frequency impulse growth. A simple question like 'Would you like a drink?' can instantly boost revenue without adding any complexity to the kitchen. It’s the ultimate tool for upselling, giving customers the brand recognition they trust while increasing the operator's basket spend without slowing down their operations.",
  "Let’s put this into practice with a real-world example: Pizza 2 Night in Twickenham. My prospecting identified this as a high-potential independent takeaway focusing on pizzas and calzones. They have a strong local delivery trade, but when I looked at their current range, I saw a significant gap. They are heavily weighted toward full-fat options like Pepsi and Fanta, and they’re completely missing the sugar-free market. My operational insight from speaking with staff confirmed that roughly 10% of their meals are currently bought with a drink—that’s a massive gap.",
  "So, how do we actually transform this? My implementation strategy for Pizza 2 Night is simple. First, we optimize the fridge. We move it to eye-level and focus on the sugar-free range, led by Pepsi Max. Second, we engineer the menu. We create 'The Max Meal'—a high-value pizza and drink bundle that makes the decision easy for the customer. And third, we trigger impulse buys at every touchpoint—from counter-top signage to flyers in the delivery bags. By making these simple visual and operational changes, we aren't just selling more drinks; we're helping the operator reach a 25% attachment rate.",
  "To achieve that 25% target, I’ve broken the execution down into three clear areas. We start with the 'Quick Wins'—relocating the fridge and installing Pepsi Max POS to drive an immediate boost in impulse sales. Then we move into 'Integration', where we launch 'The Max Meal' bundle and update the digital menus to make drinks a core part of the value proposition. Finally, we build the 'Habit' through staff training and consistent marketing touchpoints like bag flyers, ensuring we sustain that growth long-term. We’re moving the needle from a passive 10% to an active, profit-driving 25%.",
  "The opportunity at Pizza 2 Night is clear, and I’d approach it with a structured, professional process. It starts with identifying them as a high-potential account and researching their current attachment gap and supplier setup. My approach is all about building rapport with the owner—not just selling a product. I’ll showcase the massive demand for Pepsi Max and how it fits their demographic, then handle any objections by showing how we can fix their fridge visibility with better POS. I’ll close by securing a trial order for their busiest weekend, and most importantly, I’ll follow up to review the data and plan the next stage of growth. This is how I’d actually sell the brand into this account.",
  "Managing a territory like this requires extreme efficiency. I plan my journeys with 14 visits per day, using geographic clustering to minimize travel. My strategy is simple: I start at the furthest location first and work my way back toward base. This ensures that I protect my selling time during peak hours rather than spending the best part of the day behind the wheel. It’s about balancing new business prospecting with existing account growth to ensure consistent coverage across the entire territory. On a typical Monday, I'd start at 9 AM at my furthest account, spend roughly 30 minutes per visit, and finish my 14th visit near my home base around 5:30 PM.",
  "Finally, let’s talk about the brand mix. Pepsi Max is our core driver—it’s the fastest-growing no-sugar cola and the perfect meal pairing. We round that out with 7UP Free and Tango for variety, and Lipton Ice Tea for the health-conscious consumer. I’ve also included Rockstar for that high-margin impulse buy, especially for late-night customers. You’ll notice I’ve excluded glass-bottled brands like J2O and demographic mismatches like Fruit Shoot; in a fast-paced QSR assembly line, we need brands that integrate seamlessly and match the adult-focused late-night trade of an outlet like Pizza 2 Night.",
  "To wrap up, we’ve looked at the QSR sector’s need for speed, how a consultative sales process can unlock hidden revenue in accounts like Pizza 2 Night, and how I manage my territory for maximum productivity. My focus is simple: helping independent operators increase their spend per customer while keeping their service fast and efficient. That is how we drive long-term volume growth for Britvic. Thank you for your time, and I’d be happy to take any questions."
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [practiceMode, setPracticeMode] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className={`min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 sm:p-8 font-sans transition-all duration-500 ${practiceMode ? 'max-w-none' : ''}`}>
      
      {/* Presentation Container */}
      <div className={`transition-all duration-500 bg-white rounded-2xl shadow-2xl overflow-hidden relative border border-slate-700 ${practiceMode ? 'w-full max-w-7xl flex h-[80vh]' : 'w-full max-w-6xl aspect-video flex flex-col'}`}>
        
        {/* Practice Mode Sidebar (Left) */}
        <AnimatePresence>
          {practiceMode && (
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="w-[40%] bg-blue-900 text-white p-10 flex flex-col overflow-hidden shadow-2xl z-20 border-r border-blue-400/30"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-blue-300">Practice Script</h3>
                <button onClick={() => setPracticeMode(false)} className="text-blue-300 hover:text-white transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
                <p className="text-xl font-medium leading-relaxed text-blue-50">
                  {speakerNotes[currentSlide]}
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-blue-400/20 text-blue-300 text-xs italic">
                Focus on the flow and the 7 steps of selling.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Slide Content (Right) */}
        <div className={`${practiceMode ? 'w-[60%]' : 'w-full'} h-full relative overflow-hidden`}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <CurrentSlideComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Persistent Controls */}
      <div className="w-full max-w-6xl mt-6 bg-slate-800 rounded-xl shadow-lg p-4 flex items-center justify-between text-white border border-slate-700">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium bg-slate-900 px-4 py-2 rounded-lg border border-slate-700">
            Slide {currentSlide + 1} of {slides.length}
          </span>
          <button 
            onClick={() => setShowNotes(!showNotes)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${showNotes ? 'bg-blue-600 hover:bg-blue-700' : 'bg-slate-700 hover:bg-slate-600'}`}
            title="Toggle Speaker Notes"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-sm font-medium">Notes</span>
          </button>
          <button 
            onClick={() => setPracticeMode(!practiceMode)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${practiceMode ? 'bg-orange-600 hover:bg-orange-700' : 'bg-slate-700 hover:bg-slate-600'}`}
            title="Toggle Practice Mode"
          >
            <Smartphone className="w-5 h-5" />
            <span className="text-sm font-medium">Practice Mode</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={prevSlide} 
            disabled={currentSlide === 0}
            className="flex items-center space-x-2 px-6 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="font-medium">Previous</span>
          </button>
          <button 
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center space-x-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="font-medium">Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="w-px h-8 bg-slate-700 mx-2"></div>
          <button 
            onClick={toggleFullscreen}
            className="p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Speaker Notes Panel */}
      <AnimatePresence>
        {showNotes && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="w-full max-w-6xl mt-6 bg-white rounded-xl shadow-lg p-6 border border-slate-200"
          >
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Speaker Notes</h3>
            <p className="text-lg text-slate-700 leading-relaxed">
              {speakerNotes[currentSlide]}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions */}
      <div className="mt-8 text-slate-400 text-sm flex items-center space-x-4">
        <span>Use <kbd className="bg-slate-800 px-2 py-1 rounded">←</kbd> <kbd className="bg-slate-800 px-2 py-1 rounded">→</kbd> to navigate</span>
      </div>
    </div>
  );
}
