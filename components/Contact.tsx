import React from 'react';
import { ContentData } from '../types';
import { EMAIL, PHONE, ADDRESS } from '../constants';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

interface ContactProps {
  content: ContentData;
}

const Contact: React.FC<ContactProps> = ({ content }) => {
  return (
    <section id="contact" className="py-20 bg-beige-100 dark:bg-zinc-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
                {content.contact.title}
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                {content.contact.subtitle}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4 p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="p-3 bg-beige-100 dark:bg-zinc-800 rounded-full text-beige-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">{content.contact.email}</h3>
                  <a href={`mailto:${EMAIL}`} className="text-zinc-600 dark:text-zinc-400 hover:text-beige-600 transition-colors">{EMAIL}</a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="p-3 bg-beige-100 dark:bg-zinc-800 rounded-full text-beige-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">{content.contact.phone}</h3>
                  <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-zinc-600 dark:text-zinc-400 hover:text-beige-600 transition-colors">{PHONE}</a>
                </div>
              </div>

               <div className="flex items-start gap-4 p-6 bg-white dark:bg-zinc-900 rounded-xl shadow-sm hover:shadow-md transition-all">
                <div className="p-3 bg-beige-100 dark:bg-zinc-800 rounded-full text-beige-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 dark:text-white mb-1">{content.contact.address}</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">{ADDRESS}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Contact Form */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg p-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-zinc-800 border-transparent focus:border-beige-500 focus:bg-white dark:focus:bg-zinc-800 focus:ring-0 text-zinc-900 dark:text-white transition-all" />
                </div>
                <div className="col-span-2 md:col-span-1">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-zinc-800 border-transparent focus:border-beige-500 focus:bg-white dark:focus:bg-zinc-800 focus:ring-0 text-zinc-900 dark:text-white transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Subject</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-zinc-800 border-transparent focus:border-beige-500 focus:bg-white dark:focus:bg-zinc-800 focus:ring-0 text-zinc-900 dark:text-white transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg bg-zinc-50 dark:bg-zinc-800 border-transparent focus:border-beige-500 focus:bg-white dark:focus:bg-zinc-800 focus:ring-0 text-zinc-900 dark:text-white transition-all"></textarea>
              </div>
              
              <button className="w-full py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                {content.contact.sendButton}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Mostafa Frikel. All rights reserved.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Contact;