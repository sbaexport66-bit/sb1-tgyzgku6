import { Recycle, Factory, Truck, Award, Shield, Leaf, MapPin, Phone, Mail, ChevronRight, Zap, Globe } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-cyan-500/20 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Recycle className="w-10 h-10 text-cyan-400" />
              <div className="absolute inset-0 blur-xl bg-cyan-400/30" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight">FRA RECYCLING</h1>
              <p className="text-xs text-cyan-400 font-semibold">TYRES FRANCE</p>
            </div>
          </div>
          <a href="tel:+33761422268" className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
            <Phone className="w-4 h-4" />
            <span className="hidden md:inline">+33 7 61 42 22 68</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-blue-600/10 to-slate-950" />
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/128421/pexels-photo-128421.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />

          {/* Animated Grid */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-8 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-semibold">Innovation in Recycling Technology</span>
          </div>

          <h2 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            FUTURE OF RECYCLING
          </h2>

          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            Transforming waste tyres into sustainable solutions through cutting-edge technology and environmental innovation
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all flex items-center justify-center gap-2">
              <span>Our Services</span>
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-slate-800/50 backdrop-blur-sm border-2 border-cyan-500/30 rounded-full text-white font-bold text-lg hover:bg-slate-800 hover:border-cyan-500 transition-all">
              Contact Us
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-cyan-400 mb-2">15K+</div>
              <div className="text-slate-400 text-sm">Tonnes Recycled</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-cyan-400 mb-2">98%</div>
              <div className="text-slate-400 text-sm">Recovery Rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-cyan-400 mb-2">24/7</div>
              <div className="text-slate-400 text-sm">Operations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-black text-white mb-4">
              Advanced <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Solutions</span>
            </h3>
            <p className="text-slate-400 text-lg">Leading-edge technology for sustainable tyre management</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all backdrop-blur-sm hover:shadow-xl hover:shadow-cyan-500/20">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Factory className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-3">Processing</h4>
              <p className="text-slate-400">State-of-the-art facilities for efficient tyre processing and material recovery</p>
            </div>

            <div className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all backdrop-blur-sm hover:shadow-xl hover:shadow-cyan-500/20">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-3">Logistics</h4>
              <p className="text-slate-400">Comprehensive collection and transportation services across France</p>
            </div>

            <div className="group p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all backdrop-blur-sm hover:shadow-xl hover:shadow-cyan-500/20">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-3">Sustainability</h4>
              <p className="text-slate-400">Circular economy solutions with zero-waste commitment</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
            {[
              { icon: Award, label: 'ISO Certified' },
              { icon: Shield, label: 'EU Compliant' },
              { icon: Leaf, label: 'Carbon Neutral' },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-slate-800/30 rounded-xl border border-cyan-500/10 backdrop-blur-sm">
                <item.icon className="w-6 h-6 text-cyan-400" />
                <span className="text-white font-semibold">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Showcase */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-black text-white mb-4">
              Import & <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Export</span>
            </h3>
            <p className="text-slate-400 text-lg">International trading of scrap tyres and recyclable materials</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="relative overflow-hidden rounded-3xl h-96">
              <img
                src="https://images.pexels.com/photos/128421/pexels-photo-128421.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Baled Scrap Tyres"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h4 className="text-3xl font-black text-white mb-3">Baled Scrap Tyres</h4>
                <p className="text-cyan-400 text-lg mb-4">Compressed waste tyres ready for export</p>
                <ul className="text-slate-300 space-y-2">
                  <li>• Container & bulk shipping available</li>
                  <li>• Quality sorted & baled materials</li>
                  <li>• Competitive pricing & fast delivery</li>
                </ul>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl h-96">
              <img
                src="https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Aluminum UBC"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h4 className="text-3xl font-black text-white mb-3">Aluminum UBC</h4>
                <p className="text-cyan-400 text-lg mb-4">Used beverage cans - premium grade scrap</p>
                <ul className="text-slate-300 space-y-2">
                  <li>• High-purity aluminum scrap</li>
                  <li>• International export capabilities</li>
                  <li>• Certified quality & compliance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Gallery */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-5xl font-black text-white mb-4">
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Services</span>
            </h3>
            <p className="text-slate-400 text-lg">Comprehensive recycling and trading solutions</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              {
                image: 'https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Scrap Tyres Collection',
                description: 'Professional waste tyre collection services'
              },
              {
                image: 'https://images.pexels.com/photos/128421/pexels-photo-128421.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Baled Tyres',
                description: 'Compressed & baled tyres for efficient transport'
              },
              {
                image: 'https://images.pexels.com/photos/3735219/pexels-photo-3735219.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Recycling Operations',
                description: 'Advanced tyre processing & material recovery'
              },
              {
                image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Aluminum UBC',
                description: 'Used beverage cans recycling & trading'
              },
              {
                image: 'https://images.pexels.com/photos/262353/pexels-photo-262353.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Import/Export',
                description: 'International tyre & scrap metal logistics'
              },
              {
                image: 'https://images.pexels.com/photos/1005644/pexels-photo-1005644.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Warehouse Storage',
                description: 'Secure storage facilities for bulk materials'
              },
              {
                image: 'https://images.pexels.com/photos/9595019/pexels-photo-9595019.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Recycled Materials',
                description: 'High-quality rubber crumb & granulate'
              },
              {
                image: 'https://images.pexels.com/photos/5217882/pexels-photo-5217882.jpeg?auto=compress&cs=tinysrgb&w=800',
                title: 'Metal Recycling',
                description: 'Aluminum & steel wire recovery from tyres'
              }
            ].map((product, index) => (
              <div key={index} className="group relative overflow-hidden rounded-2xl">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
                <div className="absolute inset-0 border-2 border-cyan-500/0 group-hover:border-cyan-500/50 rounded-2xl transition-all" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform">
                  <h4 className="text-2xl font-bold text-white mb-2">{product.title}</h4>
                  <p className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 to-slate-900" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-3xl border border-cyan-500/30 p-12 backdrop-blur-xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-4xl font-black text-white mb-6">
                  Get in <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Touch</span>
                </h3>
                <p className="text-slate-300 mb-8 text-lg">
                  Ready to transform your waste tyres into valuable resources? Contact us today.
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-slate-800/50 rounded-xl">
                    <MapPin className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-1" />
                    <div>
                      <div className="text-white font-semibold mb-1">Address</div>
                      <div className="text-slate-400">14 Avenue du Général de Gaulle</div>
                      <div className="text-slate-400">94160 Saint-Mandé, France</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                    <Phone className="w-6 h-6 text-cyan-400" />
                    <div>
                      <div className="text-white font-semibold mb-1">Phone</div>
                      <a href="tel:+33761422268" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                        +33 7 61 42 22 68
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                    <Mail className="w-6 h-6 text-cyan-400" />
                    <div>
                      <div className="text-white font-semibold mb-1">Email</div>
                      <a href="mailto:contact@frarecycling.fr" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                        contact@frarecycling.fr
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 rounded-2xl p-8 border border-cyan-500/20">
                <h4 className="text-2xl font-bold text-white mb-6">Send us a message</h4>
                <form className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
                  />
                  <textarea
                    placeholder="Your Message"
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-800/50 border border-cyan-500/20 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
                  />
                  <button className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-bold hover:shadow-lg hover:shadow-cyan-500/50 transition-all">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-cyan-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Recycle className="w-8 h-8 text-cyan-400" />
              <div>
                <h3 className="text-xl font-bold text-white">FRA RECYCLING TYRES FRANCE</h3>
                <p className="text-sm text-slate-400">Innovation in Sustainability</p>
              </div>
            </div>
            <div className="text-slate-400 text-sm text-center md:text-right">
              <p>© 2024 FRA Recycling. All rights reserved.</p>
              <p className="mt-1">14 Avenue du Général de Gaulle, 94160 Saint-Mandé, France</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
