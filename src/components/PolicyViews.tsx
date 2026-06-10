import React, { useState } from 'react';
import { ScreenId, FAQCategory } from '../types';
import { faqCategories, teamMembers, milestones, values } from '../data';
import { Search, MapPin, Ruler, Truck, ShieldCheck, HelpCircle, ChevronDown, RefreshCw, Sparkles, Home, ShoppingBag, PhoneCall, Gift } from 'lucide-react';
import { motion } from 'motion/react';

interface PolicyViewsProps {
  screenId: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export default function PolicyViews({ screenId, onNavigate }: PolicyViewsProps) {
  // FAQ Search state
  const [faqSearch, setFaqSearch] = useState('');
  const [activeFaqTab, setActiveFaqTab] = useState('orders');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  // Size guide categories
  const [sizeTab, setSizeTab] = useState<'Men' | 'Women' | 'Kids'>('Women');

  // Contact Us or 404 searches
  const [notFoundSearch, setNotFoundSearch] = useState('');

  // Helpers to scroll to top on nav
  const handleNav = (screen: ScreenId) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    onNavigate(screen);
  };

  // Rendering Breadcrumb helper
  const renderBreadcrumb = (currentLabel: string) => (
    <div className="py-4 text-3xs uppercase tracking-widest text-stone-500 flex items-center gap-1.5 font-sans mb-6">
      <span onClick={() => handleNav(ScreenId.HOME)} className="cursor-pointer hover:text-amber-700">Home</span>
      <span>&gt;</span>
      <span className="text-stone-850 font-bold">{currentLabel}</span>
    </div>
  );

  // ------------------------------------------------------------------------
  // 1. ABOUT US VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.ABOUT_US) {
    return (
      <div id="about-us-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 font-sans">
        {renderBreadcrumb('About Us')}

        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-3xs uppercase tracking-widest text-[#C5A880] font-bold">The Craft and Story</span>
          <h1 id="about-heading" className="text-3xl md:text-5xl font-display font-medium text-stone-950 mt-2">
            About VELOUR
          </h1>
          <p className="text-sm text-stone-500 mt-4 leading-relaxed">
            Crafting contemporary silhouettes combined with authentic Pakistani textile traditions since 2019.
          </p>
        </div>

        {/* Our Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div>
            <span className="text-4xs uppercase tracking-wider text-amber-600 font-bold">ESTABLISHED 2019</span>
            <h2 id="about-story-title" className="text-xl md:text-3xl font-display font-semibold text-stone-900 mt-1 mb-4">Born from a Simple Idea</h2>
            <div className="text-xs text-stone-600 space-y-4 leading-relaxed">
              <p>
                VELOUR was founded in 2019 by two friends who were tired of choosing between quality and affordability in Pakistani fashion. Starting with a small studio in Gulberg, Lahore, we began stitching pieces that people actually wanted to wear — clean cuts, honest fabrics, and timeless designs.
              </p>
              <p>
                What began as a passion project with three local sewing machines has expanded into a fully dedicated community of tailors, weavers, and fashion designers. Today, VELOUR proudly ships to over 50 cities across Pakistan and has loaded thousands of wardrobes with everyday comfort.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] bg-stone-100 rounded-lg overflow-hidden shadow-md">
            <img
              src="https://picsum.photos/seed/la_studio/800/600"
              alt="VELOUR Stitching Studio"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-stone-950/40 to-transparent flex items-end p-6">
              <p className="text-[#FAF9F6] text-3xs uppercase tracking-widest font-mono">VELOUR Tailoring Unit — Lahore, Pakistan</p>
            </div>
          </div>
        </div>

        {/* Our Mission Section */}
        <div className="bg-stone-900 text-[#FAF9F6] rounded-xl p-8 md:p-12 text-center max-w-4xl mx-auto mb-24 shadow-lg">
          <Sparkles className="h-7 w-7 text-amber-400 mx-auto mb-4" />
          <h2 className="text-xl md:text-2xl font-display font-medium text-white mb-4">Our Mission</h2>
          <p className="text-xs md:text-sm text-stone-300 leading-relaxed max-w-2xl mx-auto">
            To make premium everyday clothing accessible to everyone in Pakistan. We believe you should not have to compromise on quality just because of a price tag. Every piece we design is meticulously tested for fit, comfort, and durability before it reaches your door.
          </p>
        </div>

        {/* Our Values Section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">What We Stand For</h2>
            <p className="text-3xs text-stone-500 uppercase tracking-widest mt-1">Our Core Pillars</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <div key={i} className="p-6 bg-white border border-stone-100 rounded-lg shadow-xs hover:border-amber-400 transition-colors">
                <span className="text-amber-600 font-mono text-xs font-bold block mb-3">0{i+1} //</span>
                <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider mb-2">{v.title}</h3>
                <p className="text-3xs text-stone-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* The People Behind VELOUR Team section */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-xl md:text-3xl font-display font-semibold text-stone-900">The People Behind VELOUR</h2>
            <p className="text-3xs text-stone-500 uppercase tracking-widest mt-1">Our Founders and Executives</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((tm, idx) => (
              <div key={idx} className="bg-white border border-stone-150 rounded-lg overflow-hidden flex flex-col text-center">
                <div className="aspect-square bg-stone-50 overflow-hidden">
                  <img
                    src={tm.image}
                    alt={tm.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover h-64 object-center"
                  />
                </div>
                <div className="p-5 flex-grow">
                  <h3 className="text-xs font-bold text-stone-900 uppercase tracking-wider">{tm.name}</h3>
                  <span className="text-4xs text-amber-700 font-semibold block uppercase tracking-widest py-1 mb-2">{tm.role}</span>
                  <p className="text-3xs text-stone-600 leading-relaxed">{tm.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones Section */}
        <div className="mb-24 bg-stone-50 rounded-xl p-8 border border-stone-100">
          <div className="text-center mb-10">
            <h2 className="text-lg md:text-2xl font-display font-semibold text-stone-900">Our Journey So Far</h2>
            <p className="text-4xs text-stone-500 uppercase tracking-widest">Growth Timeline</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-6 border-l-2 border-amber-600">
                <span className="text-lg font-bold text-stone-900 font-mono block leading-none mb-1">{m.year}</span>
                <p className="text-3xs text-stone-600 leading-normal">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Flagship Store Address CTA */}
        <div className="bg-linear-to-br from-stone-50 to-stone-100 border border-stone-200 rounded-lg p-8 md:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 max-w-4xl mx-auto">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1 bg-[#1F1F1F] text-amber-400 text-4xs uppercase tracking-widest px-2.5 py-1 rounded-sm font-semibold">
              <MapPin className="h-3 w-3" />
              Flagship Boutique
            </span>
            <h3 className="text-lg md:text-2xl font-display font-semibold text-stone-900">Come Visit Us</h3>
            <p className="text-3xs text-stone-600 leading-relaxed max-w-lg">
              We would love to meet you at our elegant flagship store. Experience our tactile premium fabrics first-hand at <strong>24-B, MM Alam Road, Gulberg III, Lahore</strong>. Open Monday–Saturday, 11am–9pm.
            </p>
          </div>
          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-6 py-3 bg-stone-900 hover:bg-amber-700 text-white font-semibold text-xs tracking-widest uppercase rounded-sm transition-colors text-center shadow-md cursor-pointer"
          >
            Get Directions
          </a>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 2. FAQ VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.FAQ) {
    // Filter FAQs based on active tab and search query
    const filteredCategories = faqCategories.map((cat) => {
      const items = cat.items.filter(
        (item) =>
          item.question.toLowerCase().includes(faqSearch.toLowerCase()) ||
          item.answer.toLowerCase().includes(faqSearch.toLowerCase())
      );
      return { ...cat, items };
    });

    const activeCategory = filteredCategories.find(cat => cat.key === activeFaqTab);

    return (
      <div id="faq-page" className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 font-sans">
        {renderBreadcrumb('FAQs')}

        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 id="faq-heading" className="text-2xl md:text-4xl font-display font-medium text-stone-900">Frequently Asked Questions</h1>
          <p className="text-sm text-stone-500 mt-2">Got questions? We have got answers.</p>
        </div>

        {/* Inline Search Bar */}
        <div className="relative mb-10 max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search FAQs... (e.g. tracking, returns)"
            value={faqSearch}
            onChange={(e) => setFaqSearch(e.target.value)}
            className="w-full text-xs pl-10 pr-4 py-3 bg-white border border-stone-200 rounded-lg outline-none focus:ring-1 focus:ring-amber-500 font-sans shadow-xs"
          />
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
        </div>

        {/* FAQ Tabs Category navigation */}
        <div id="faq-category-tabs" className="flex flex-wrap justify-center border-b border-stone-200 mb-8 gap-1">
          {faqCategories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setActiveFaqTab(cat.key);
                setExpandedFaq(null);
              }}
              className={`px-4 py-2.5 text-2xs uppercase tracking-widest font-semibold transition-colors cursor-pointer border-b-2 -mb-0.5 ${
                activeFaqTab === cat.key
                  ? 'border-amber-600 text-amber-700'
                  : 'border-transparent text-stone-500 hover:text-stone-900'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Accordions */}
        <div className="space-y-3 bg-white p-4 md:p-6 border border-stone-100 rounded-lg shadow-sm">
          {activeCategory && activeCategory.items.length > 0 ? (
            activeCategory.items.map((item, index) => {
              const uniqueKey = `${activeFaqTab}-${index}`;
              const isExpanded = expandedFaq === uniqueKey;
              return (
                <div key={index} className="border-b border-stone-100 last:border-b-0 pb-3 last:pb-0">
                  <button
                    id={`faq-btn-${uniqueKey}`}
                    onClick={() => setExpandedFaq(isExpanded ? null : uniqueKey)}
                    className="w-full flex items-center justify-between text-left py-3.5 text-xs font-semibold text-stone-900 hover:text-amber-700 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <HelpCircle className="h-4 w-4 text-amber-600 shrink-0" />
                      {item.question}
                    </span>
                    <ChevronDown className={`h-4 w-4 shrink-0 text-stone-400 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-amber-700' : ''}`} />
                  </button>

                  <div
                    id={`faq-answer-${uniqueKey}`}
                    className={`transition-all duration-350 overflow-hidden ${
                      isExpanded ? 'max-h-56 mt-1 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <p className="text-3xs text-stone-605 pl-6 leading-relaxed bg-stone-50/85 p-3.5 rounded-sm border-l-2 border-stone-200">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-10">
              <p className="text-stone-400 text-xs">No matching inquiries found. Try another search query term or clear filters.</p>
              <button onClick={() => setFaqSearch('')} className="mt-3 text-2xs hover:underline text-amber-600 font-bold">Clear Search Filter</button>
            </div>
          )}
        </div>

        {/* Still Need Help banner */}
        <div className="text-center mt-12 bg-amber-50 rounded-lg p-6 border border-amber-100 max-w-xl mx-auto">
          <p className="text-3xs text-amber-800 font-semibold uppercase tracking-wider">STILL HAVE QUESTIONS?</p>
          <p className="text-xs text-stone-700 mt-1 max-w-sm mx-auto">Our Customer Care team is available online 24/7. Reach us directly for quick assistance.</p>
          <div className="flex justify-center gap-4 mt-4">
            <button onClick={() => handleNav(ScreenId.CONTACT_US)} className="px-4 py-2 bg-stone-900 text-white text-3xs uppercase tracking-widest font-semibold hover:bg-amber-700 transition-colors cursor-pointer">Contact Us</button>
            <a href="mailto:support@velour.pk" className="px-4 py-2 border border-stone-300 text-stone-750 text-3xs uppercase tracking-widest font-semibold hover:bg-white transition-colors">Email Support</a>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 3. SIZE GUIDE VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.SIZE_GUIDE) {
    return (
      <div id="size-guide-page" className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 font-sans">
        {renderBreadcrumb('Size Guide')}

        {/* Page Header */}
        <div className="text-center mb-12">
          <Ruler className="h-8 w-8 text-amber-600 mx-auto mb-3" />
          <h1 id="size-guide-heading" className="text-2xl md:text-4xl font-display font-medium text-stone-900">Size Guide</h1>
          <p className="text-sm text-stone-500 mt-2">Find your perfect fit. Measure yourself and compare with our size charts.</p>
        </div>

        {/* How to Measure Section */}
        <div className="bg-white border border-stone-100 rounded-lg p-6 md:p-8 shadow-xs mb-12">
          <h2 id="size-guide-measure-title" className="text-md uppercase tracking-widest font-bold text-stone-900 border-b border-stone-100 pb-3.5 mb-6 flex items-center gap-2">
            <span>How to Take Your Measurements</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="h-10 w-10 text-xs font-mono font-bold bg-amber-50 text-amber-800 rounded-full flex items-center justify-center mx-auto mb-3">01</div>
              <h3 className="text-2xs uppercase tracking-wider font-bold text-stone-800 mb-1">1. Chest Gauge</h3>
              <p className="text-4xs text-stone-500 leading-relaxed">Measure horizontally around the fullest part of your chest/bust fully around.</p>
            </div>
            <div className="text-center">
              <div className="h-10 w-10 text-xs font-mono font-bold bg-amber-50 text-amber-800 rounded-full flex items-center justify-center mx-auto mb-3">02</div>
              <h3 className="text-2xs uppercase tracking-wider font-bold text-stone-800 mb-1">2. Natural Waist</h3>
              <p className="text-4xs text-stone-500 leading-relaxed font-sans">Measure around your natural narrow waistline curve, usually near the navel.</p>
            </div>
            <div className="text-center">
              <div className="h-10 w-10 text-xs font-mono font-bold bg-amber-50 text-amber-800 rounded-full flex items-center justify-center mx-auto mb-3">03</div>
              <h3 className="text-2xs uppercase tracking-wider font-bold text-stone-800 mb-1">3. Hips</h3>
              <p className="text-4xs text-stone-500 leading-relaxed font-sans">Measure around the widest, fullest segment of your natural hip alignment.</p>
            </div>
            <div className="text-center">
              <div className="h-10 w-10 text-xs font-mono font-bold bg-amber-50 text-amber-800 rounded-full flex items-center justify-center mx-auto mb-3">04</div>
              <h3 className="text-2xs uppercase tracking-wider font-bold text-stone-800 mb-1">4. Torso Length</h3>
              <p className="text-4xs text-stone-500 leading-relaxed font-sans">Measure vertically from the highest crest of your shoulder straight to hemline.</p>
            </div>
          </div>
          <div className="mt-8 pt-5 border-t border-stone-100 text-center">
            <p className="text-3xs italic text-stone-500">
              💡 <strong>Fitting Tip:</strong> For best fit, wear fitted clothing while taking measurements. Add 1–2 cm buffer for supreme everyday breathing comfort.
            </p>
          </div>
        </div>

        {/* Size tables Navigation */}
        <div id="size-guide-tabs" className="flex justify-center border-b border-stone-200 mb-8 max-w-sm mx-auto">
          {(['Men', 'Women', 'Kids'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSizeTab(tab)}
              className={`flex-1 text-center py-2.5 text-2xs uppercase tracking-widest font-bold transition-all cursor-pointer border-b-2 -mb-0.5 ${
                sizeTab === tab
                  ? 'border-amber-600 text-amber-700'
                  : 'border-transparent text-stone-400 hover:text-stone-700'
              }`}
            >
              {tab} Collection
            </button>
          ))}
        </div>

        {/* Render Selected Table */}
        <div className="bg-white border border-stone-100 rounded-lg shadow-sm overflow-hidden mb-12">
          {sizeTab === 'Men' && (
            <div className="animate-fade-in p-2 md:p-4">
              <h3 className="text-xs font-bold text-stone-800 uppercase tracking-widest p-2 border-b border-stone-100 mb-3">Men's Apparel Standard Chart (cm)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-2xs">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 uppercase tracking-wider border-b border-stone-100 text-3xs font-semibold">
                      <th className="p-3">Standard Size</th>
                      <th className="p-3">Chest (cm)</th>
                      <th className="p-3">Waist (cm)</th>
                      <th className="p-3">Hips (cm)</th>
                      <th className="p-3">Shirt Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700">
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">XS</td><td className="p-3">84</td><td className="p-3">67</td><td className="p-3">88</td><td className="p-3">70</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">S</td><td className="p-3">88</td><td className="p-3">71</td><td className="p-3">92</td><td className="p-3">71</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">M</td><td className="p-3">92</td><td className="p-3">75</td><td className="p-3">96</td><td className="p-3">72</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">L</td><td className="p-3">96</td><td className="p-3">80</td><td className="p-3">100</td><td className="p-3">73</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">XL</td><td className="p-3">100</td><td className="p-3">85</td><td className="p-3">104</td><td className="p-3">74</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">XXL</td><td className="p-3">106</td><td className="p-3">91</td><td className="p-3">110</td><td className="p-3">75</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">3XL</td><td className="p-3">112</td><td className="p-3">97</td><td className="p-3">116</td><td className="p-3">76</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {sizeTab === 'Women' && (
            <div className="animate-fade-in p-2 md:p-4">
              <h3 className="text-xs font-bold text-stone-800 uppercase tracking-widest p-2 border-b border-stone-100 mb-3">Women's Standard Fitted Chart (cm)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-2xs">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 uppercase tracking-wider border-b border-stone-100 text-3xs font-semibold">
                      <th className="p-3">Standard Size</th>
                      <th className="p-3">Chest (cm)</th>
                      <th className="p-3">Waist (cm)</th>
                      <th className="p-3">Hips (cm)</th>
                      <th className="p-3">Shirt Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700">
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">XS</td><td className="p-3">76</td><td className="p-3">60</td><td className="p-3">84</td><td className="p-3">58</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">S</td><td className="p-3">80</td><td className="p-3">64</td><td className="p-3">88</td><td className="p-3">59</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">M</td><td className="p-3">84</td><td className="p-3">68</td><td className="p-3">92</td><td className="p-3">60</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">L</td><td className="p-3">88</td><td className="p-3">72</td><td className="p-3">96</td><td className="p-3">61</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">XL</td><td className="p-3">92</td><td className="p-3">77</td><td className="p-3">100</td><td className="p-3">62</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">XXL</td><td className="p-3">98</td><td className="p-3">83</td><td className="p-3">106</td><td className="p-3">63</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {sizeTab === 'Kids' && (
            <div className="animate-fade-in p-2 md:p-4">
              <h3 className="text-xs font-bold text-stone-800 uppercase tracking-widest p-2 border-b border-stone-100 mb-3">Kids Growth & Age Matrix (cm)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-2xs">
                  <thead>
                    <tr className="bg-stone-50 text-stone-500 uppercase tracking-wider border-b border-stone-100 text-3xs font-semibold">
                      <th className="p-3">Age Group</th>
                      <th className="p-3">Height range (cm)</th>
                      <th className="p-3">Chest (cm)</th>
                      <th className="p-3">Waist (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700">
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">2–3Y</td><td className="p-3">92–98</td><td className="p-3">53</td><td className="p-3">52</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">4–5Y</td><td className="p-3">104–110</td><td className="p-3">57</td><td className="p-3">54</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">6–7Y</td><td className="p-3">116–122</td><td className="p-3">61</td><td className="p-3">56</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">8–9Y</td><td className="p-3">128–134</td><td className="p-3">65</td><td className="p-3">58</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">10–11Y</td><td className="p-3">140–146</td><td className="p-3">69</td><td className="p-3">60</td></tr>
                    <tr><td className="p-3 font-semibold text-stone-900 bg-stone-50/50">12–13Y</td><td className="p-3">152–158</td><td className="p-3">73</td><td className="p-3">62</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Sizing Assistance note */}
        <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 text-center max-w-xl mx-auto">
          <p className="text-3xs text-stone-500 uppercase tracking-wider font-bold">Unsure of Your Perfect Fit?</p>
          <p className="text-2xs text-stone-605 mt-2 max-w-sm mx-auto font-sans">
            Do not worry. Send us your custom measurements (height, bust size, shoulder width) directly at <a href="mailto:support@velour.pk" className="text-amber-700 font-bold hover:underline">support@velour.pk</a>, and our personal tailors will recommend the exact match!
          </p>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 4. SHIPPING & RETURNS POLICY VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.SHIPPING_RETURNS) {
    return (
      <div id="shipping-returns-page" className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 font-sans">
        {renderBreadcrumb('Shipping & Returns')}

        {/* Page Header */}
        <div className="text-center mb-16">
          <Truck className="h-8 w-8 text-amber-600 mx-auto mb-3 animate-bounce" />
          <h1 id="shipping-heading" className="text-2xl md:text-4xl font-display font-medium text-stone-900">Shipping & Returns</h1>
          <p className="text-sm text-stone-500 mt-2">Smooth country-wide courier tracking and honest exchange terms.</p>
        </div>

        {/* Shipping Policy Section */}
        <div className="bg-white border border-stone-100 rounded-lg p-6 md:p-8 shadow-xs mb-10">
          <h2 id="shipping-policy-title" className="text-sm uppercase tracking-widest font-bold text-stone-900 border-b border-stone-100 pb-3 mb-5">
            01 / Shipping Policy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-center text-stone-700">
            <div className="p-4 bg-stone-50/50 rounded border border-stone-100">
              <span className="block text-2xs font-bold text-stone-900 uppercase">Standard Delivery</span>
              <p className="text-3xs text-stone-500 mt-1 mb-2">3–5 working days nationwide</p>
              <span className="text-xs font-bold text-amber-700">FREE over Rs. 2,999</span>
              <span className="block text-4xs text-stone-400 mt-0.5">( अन्यथा Rs. 199 flat )</span>
            </div>
            <div className="p-4 bg-stone-50/50 rounded border border-stone-100">
              <span className="block text-2xs font-bold text-stone-900 uppercase">Express Delivery</span>
              <p className="text-3xs text-stone-500 mt-1 mb-2">1–2 working days (Major Cities)</p>
              <span className="text-xs font-bold text-amber-700">Rs. 399 flat rate</span>
              <span className="block text-4xs text-stone-400 mt-0.5">( Express dispatch prioritisation )</span>
            </div>
            <div className="p-4 bg-stone-50/50 rounded border border-stone-100">
              <span className="block text-2xs font-bold text-stone-900 uppercase">Remote Locations</span>
              <p className="text-3xs text-stone-500 mt-1 mb-2">5–8 working days timeline</p>
              <span className="text-xs font-bold text-stone-700">Subject to courier</span>
              <span className="block text-4xs text-stone-400 mt-0.5">( Inner Balochistan / GB zones )</span>
            </div>
          </div>

          <div className="text-3xs text-stone-600 space-y-3 leading-relaxed">
            <p>
              📍 <strong>Cities Covered:</strong> We deliver to over 1,200 postcodes and major metropolitan sectors across Pakistan, including Lahore, Karachi, Islamabad, Peshawar, Rawalpindi, Quetta, Faisalabad, Sialkot, and Multan.
            </p>
            <p>
              ⏳ <strong>Order Cutoff:</strong> All orders placed before 2:00 PM are packaged and dispatched to courier depots on the same dispatch cycle (Monday to Saturday, excluding national holidays).
            </p>
            <p>
              📦 <strong>Courier Partners:</strong> We work in close automation with premier logistics networks: <strong>TCS Express, Leopard Courier, and Rider Logistics</strong>.
            </p>
            <p>
              🔗 <strong>Order Tracking:</strong> SMS and email alerts containing localized courier tracking URLs are dispatched immediately upon warehouse boarding.
            </p>
            <p className="text-linear-caption text-4xs italic text-stone-400">
              * Please note: VELOUR cannot be held legally liable for localized delays arising from regional security constraints, inclement weather patterns, or courier logistics backlogs.
            </p>
          </div>
        </div>

        {/* Returns & Exchange Policy Section */}
        <div className="bg-white border border-stone-100 rounded-lg p-6 md:p-8 shadow-xs mb-12">
          <h2 id="returns-policy-title" className="text-sm uppercase tracking-widest font-bold text-stone-900 border-b border-stone-100 pb-3 mb-5">
            02 / Returns & Exchange Policy
          </h2>
          <div className="text-3xs text-stone-605 space-y-4 leading-relaxed mb-8">
            <p className="text-xs text-stone-800 font-semibold bg-stone-50 p-3 rounded border-l-3 border-amber-600">
              We stand behind our garments. If your item isn't a perfect fit, we provide a 7-day easy return window upon parcel delivery.
            </p>
            <div>
              <strong className="text-stone-900 text-3xs block mb-1 uppercase">Eligible Wardrobe Items:</strong>
              <p>Garments must be returned completely unworn, unwashed, unaltered by stitching or length modifications, and retain all original product tags, dust covers, and invoices intact.</p>
            </div>
            <div>
              <strong className="text-stone-900 text-3xs block mb-1 uppercase">Non-Returnable Items:</strong>
              <p>Items purchased from clearance/Sale bins, customized unstitched suit lengths, or merchandise that exhibits signs of heavy usage/makeup smudging cannot be accepted.</p>
            </div>
          </div>

          {/* Process steps */}
          <div className="space-y-4">
            <strong className="text-stone-800 text-2xs uppercase block">Our 4-Step Free Return Process:</strong>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
              <div className="p-3 bg-stone-50 rounded">
                <span className="block font-bold text-stone-900 text-4xs uppercase mb-1">Step 1</span>
                <p className="text-5xs text-stone-500">Email support@velour.pk with Order ID & clear photos.</p>
              </div>
              <div className="p-3 bg-stone-50 rounded">
                <span className="block font-bold text-stone-900 text-4xs uppercase mb-1">Step 2</span>
                <p className="text-5xs text-stone-500">Receive return confirmation/approval within 24 hours.</p>
              </div>
              <div className="p-3 bg-stone-50 rounded">
                <span className="block font-bold text-stone-900 text-4xs uppercase mb-1">Step 3</span>
                <p className="text-5xs text-stone-500">We arrange TCS self-pickup from your delivery location.</p>
              </div>
              <div className="p-3 bg-stone-50 rounded">
                <span className="block font-bold text-stone-900 text-4xs uppercase mb-1">Step 4</span>
                <p className="text-5xs text-stone-500">Refund/Store exchange processed within 5-7 working days.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-stone-100">
            <h4 className="text-2xs font-bold uppercase text-stone-900 mb-1.5">Refund Methods Available:</h4>
            <p className="text-3xs text-stone-600 leading-relaxed">
              Amounts will be refunded to original credit/debit channels or direct transfers to EasyPaisa, JazzCash, or standard Bank Accounts. For Cash on Delivery (COD) transactions, direct bank wire details must be submitted for digital refund transfers.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 5. PRIVACY POLICY VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.PRIVACY_POLICY) {
    return (
      <div id="privacy-policy-page" className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 font-sans">
        {renderBreadcrumb('Privacy Policy')}

        <div className="bg-white border border-stone-100 rounded-lg p-6 md:p-10 shadow-xs text-stone-700 space-y-6">
          <div className="border-b border-stone-100 pb-5">
            <span className="text-4xs text-amber-600 font-mono font-bold uppercase block tracking-widest">VELOUR LEGAL TERMS</span>
            <h1 id="privacy-heading" className="text-2xl md:text-3xl font-display font-medium text-stone-900 mt-1">Privacy Policy</h1>
            <span className="text-4xs text-stone-400 block mt-1">Last updated: October 1, 2026</span>
          </div>

          <div className="space-y-4 text-3xs leading-relaxed font-sans text-stone-600">
            <section className="space-y-2">
              <h2 className="text-xs font-bold text-stone-950 uppercase tracking-widest">1. Introduction</h2>
              <p>
                Welcome to VELOUR (support@velour.pk). We respect your privacy and are committed to protecting any personal data you share with us. This Privacy Policy details how we collect, safeguard, and disclose your profile metrics when you utilize our online retail store, mobile applets, or complete transactions at our flagship Lahore boutique.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-bold text-stone-950 uppercase tracking-widest">2. Information We Collect</h2>
              <p>
                To provide smooth e-commerce services, we collect structural information:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Contact details:</strong> Name, shipping/billing address, phone number, email address.</li>
                <li><strong>Transaction metrics:</strong> Cart logs, checkout items, price paid, payment receipt, tax logs.</li>
                <li><strong>Preferences:</strong> Wishlist items, sizing preferences, order history.</li>
                <li><strong>Device parameters:</strong> Browser specs, session time, geolocation, cookie logs.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-bold text-stone-950 uppercase tracking-widest">3. How We Use Your Information</h2>
              <p>
                We process your analytical data strictly for secure and legally recognized reasons:
              </p>
              <p>
                These include packaging shipping crates, delivering items via TCS/Leopards, forwarding confirming SMS/email tracking, responding immediately via consumer bots, refining shop layouts, preventing fraudulent transaction triggers, and issuing opt-in summer catalog marketing campaigns.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-bold text-stone-950 uppercase tracking-widest">4. Information Sharing & Third Party Links</h2>
              <p>
                We strictly reject selling, renting, or trading customer personal data with third-party catalog agencies. We only share target metrics with verified logistics partners (TCS, Leopard) and direct payment processing banks, ensuring end-to-end data safety.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-bold text-stone-950 uppercase tracking-widest">5. Cookies and Security measures</h2>
              <p>
                We use browser-based cookies to maintain your shopping cart items, remember login sessions, and track web traffic anonymously. Security is maintained on our servers using SSL (Secure Sockets Layer) tokenized encryption, limiting physical database access to designated IT officers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xs font-bold text-stone-950 uppercase tracking-widest">6. Your Rights & Contacts</h2>
              <p>
                You retain complete power to access, edit, request copies of, or delete your personal details. For queries or data retrieval requests, contact our legal desk directly at <a href="mailto:privacy@velour.pk" className="text-amber-700 font-bold hover:underline">privacy@velour.pk</a> or call support at +92 300 1234567. We respond to all requests within 48 working hours.
              </p>
            </section>
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------------------
  // 6. 404 NOT FOUND VIEW
  // ------------------------------------------------------------------------
  if (screenId === ScreenId.NOT_FOUND) {
    const handle404Search = (e: React.FormEvent) => {
      e.preventDefault();
      if (notFoundSearch.trim()) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        onNavigate(ScreenId.SHOP);
      }
    };

    return (
      <div id="not-found-page" className="max-w-xl mx-auto px-4 text-center py-20 font-sans">
        {/* Large 404 Visual Display */}
        <span className="text-8xl md:text-9xl font-display font-medium text-stone-200 select-none animate-pulse">404</span>
        
        {/* Lost Hanger visual element description */}
        <div className="w-24 h-24 border-2 border-dashed border-stone-200 rounded-full flex items-center justify-center mx-auto -mt-6 bg-white mb-6">
          <svg className="h-10 w-10 text-stone-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
          </svg>
        </div>

        <h1 id="not-found-title" className="text-xl md:text-3xl font-display font-semibold text-stone-900">Oops! Page Not Found</h1>
        <p className="text-xs text-stone-500 mt-2 max-w-sm mx-auto leading-relaxed">
          The page you are looking for does not exist or has been moved to a newer directory. Let's get you back on track!
        </p>

        {/* Helpful navigation buttons */}
        <div className="flex flex-wrap justify-center gap-3.5 mt-8 max-w-sm mx-auto">
          <button
            onClick={() => handleNav(ScreenId.HOME)}
            className="flex-1 px-4 py-2.5 bg-stone-900 text-white rounded-sm text-2xs uppercase tracking-widest font-bold hover:bg-amber-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
          >
            <Home className="h-3H w-3 stroke-[2]" />
            Go to Homepage
          </button>
          <button
            onClick={() => handleNav(ScreenId.SHOP)}
            className="flex-1 px-4 py-2.5 border border-stone-300 bg-white text-stone-800 rounded-sm text-2xs uppercase tracking-widest font-bold hover:bg-stone-50 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
          >
            <ShoppingBag className="h-3 w-3 stroke-[2]" />
            Browse Shop
          </button>
        </div>

        {/* Search form bar */}
        <form onSubmit={handle404Search} className="relative mt-10 max-w-sm mx-auto bg-white border border-stone-200 rounded-lg p-1.5 flex items-center shadow-xs">
          <input
            type="text"
            placeholder="Or search for something..."
            value={notFoundSearch}
            onChange={(e) => setNotFoundSearch(e.target.value)}
            className="w-full text-2xs px-2 outline-none text-stone-800"
          />
          <button type="submit" className="px-4 py-1.5 bg-stone-900 text-white rounded-sm text-4xs uppercase tracking-widest font-bold hover:bg-amber-700 cursor-pointer">
            Explore
          </button>
        </form>
      </div>
    );
  }

  return null;
}
