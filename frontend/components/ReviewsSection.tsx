import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, Send, X, Plus } from 'lucide-react';
import { ReviewItem } from '../types';

interface ReviewsProps {
  reviews: ReviewItem[];
}

const BackgroundCard: React.FC<{ item: ReviewItem }> = ({ item }) => (
  <div className="w-64 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 flex-shrink-0 mx-3 flex flex-col justify-between h-32 hover:bg-white/10 transition-colors">
      <div>
        <div className="flex gap-0.5 mb-2">
            {[...Array(5)].map((_, i) => (
            <Star key={i} size={10} className={i < item.rating ? "fill-yellow-500 text-yellow-500" : "text-gray-600"} />
            ))}
        </div>
        <p className="text-gray-300 text-[10px] line-clamp-3 leading-relaxed">"{item.text}"</p>
      </div>
      
      <div className="mt-3 flex items-center border-t border-white/5 pt-2">
          <div className="w-6 h-6 rounded-full bg-primary/40 flex items-center justify-center text-[10px] text-white font-bold mr-2">
              {item.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-gray-200 text-xs font-bold truncate">{item.name}</p>
            <p className="text-gray-500 text-[9px] truncate">{item.role}</p>
          </div>
      </div>
  </div>
);

const ReviewsSection: React.FC<ReviewsProps> = ({ reviews }) => {
  const [activeReview, setActiveReview] = useState<ReviewItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Form State (Demo only - in real app would POST to server)
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newReview, setNewReview] = useState('');
  const [newRating, setNewRating] = useState(5);

  useEffect(() => {
    if (reviews.length === 0) return;

    let timeoutId: ReturnType<typeof setTimeout>;
    const intervalDuration = 4500; 

    const showRandomReview = () => {
      const randomIdx = Math.floor(Math.random() * reviews.length);
      setActiveReview(reviews[randomIdx]);

      setTimeout(() => {
        setActiveReview(null);
      }, 3000);
    };

    const intervalId = setInterval(showRandomReview, intervalDuration);
    timeoutId = setTimeout(showRandomReview, 1000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, [reviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Review submitted! (In a real app, this would be sent to the admin dashboard for approval)");
    setShowForm(false);
    setNewName('');
    setNewRole('');
    setNewReview('');
    setNewRating(5);
  };

  return (
    <section id="reviews" className="relative py-24 bg-[#0f172a] overflow-hidden">
      
      {/* 1. Background Layer (Zoomed out marquee) */}
      <div className="absolute inset-0 flex flex-col justify-center opacity-50 select-none pointer-events-none">
         {/* Row 1 */}
         <div className="flex overflow-hidden mb-8">
            <motion.div 
               className="flex"
               animate={{ x: ["0%", "-50%"] }}
               transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
            >
               {[...reviews, ...reviews, ...reviews, ...reviews].map((item, i) => (
                  <BackgroundCard key={`r1-${i}`} item={item} />
               ))}
            </motion.div>
         </div>
         {/* Row 2 (Reverse) */}
         <div className="flex overflow-hidden mb-8">
            <motion.div 
               className="flex"
               animate={{ x: ["-50%", "0%"] }}
               transition={{ repeat: Infinity, ease: "linear", duration: 45 }}
            >
               {[...reviews, ...reviews, ...reviews, ...reviews].map((item, i) => (
                  <BackgroundCard key={`r2-${i}`} item={item} />
               ))}
            </motion.div>
         </div>
         {/* Row 3 */}
         <div className="flex overflow-hidden">
            <motion.div 
               className="flex"
               animate={{ x: ["0%", "-50%"] }}
               transition={{ repeat: Infinity, ease: "linear", duration: 35 }}
            >
               {[...reviews, ...reviews, ...reviews, ...reviews].map((item, i) => (
                  <BackgroundCard key={`r3-${i}`} item={item} />
               ))}
            </motion.div>
         </div>
      </div>

      {/* 2. Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 h-[500px] flex flex-col items-center justify-center">
         
         <motion.div 
            className="text-center mb-8"
            animate={{ opacity: activeReview ? 0.2 : 1, scale: activeReview ? 0.9 : 1 }}
         >
            <span className="text-accent font-bold tracking-widest text-sm uppercase">Testimonials</span>
            <h2 className="text-4xl font-bold text-white mt-2">What Our Clients Say</h2>
         </motion.div>

         {/* Flying Card Animation */}
         <AnimatePresence>
            {activeReview && (
               <motion.div
                  key={activeReview.id}
                  initial={{ scale: 0, opacity: 0, rotate: 60, z: -500, y: 100 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0, z: 0, y: 0 }}
                  exit={{ scale: 0, opacity: 0, rotate: -60, z: -500, y: -100 }}
                  transition={{ 
                      type: "spring", 
                      stiffness: 100, 
                      damping: 15,
                      mass: 1 
                  }}
                  className="absolute z-50 w-[90%] md:w-full max-w-lg"
               >
                  <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl border-4 border-white/20 relative">
                     <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-accent p-3 rounded-full shadow-lg">
                        <Quote className="text-white w-6 h-6 fill-current" />
                     </div>
                     
                     <div className="text-center mt-4">
                        <div className="flex justify-center mb-3 md:mb-4 space-x-1">
                           {[...Array(5)].map((_, i) => (
                              <Star key={i} size={20} className={i < activeReview.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                           ))}
                        </div>
                        <p className="text-gray-700 text-base md:text-lg italic leading-relaxed mb-6">
                           "{activeReview.text}"
                        </p>
                        <div className="border-t border-gray-100 pt-4">
                           <h4 className="font-bold text-gray-900 text-base md:text-lg">{activeReview.name}</h4>
                           <p className="text-primary text-xs md:text-sm font-medium">{activeReview.role}</p>
                        </div>
                     </div>
                  </div>
               </motion.div>
            )}
         </AnimatePresence>

         <div className="absolute -bottom-12 left-0 right-0 text-center">
            <button 
               onClick={() => setShowForm(true)}
               className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 rounded-full text-white font-medium transition-all hover:scale-105"
            >
               <Plus className="w-5 h-5 mr-2" />
               Write a Review
            </button>
         </div>
      </div>

      {/* 3. Review Form Modal */}
      <AnimatePresence>
         {showForm && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
               <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  exit={{ opacity: 0 }}
                  onClick={() => setShowForm(false)}
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm"
               />
               <motion.div 
                  initial={{ scale: 0.9, opacity: 0, y: 20 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.9, opacity: 0, y: 20 }}
                  className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative z-10 overflow-hidden"
               >
                  <div className="p-6 bg-primary text-white flex justify-between items-center">
                     <h3 className="font-bold text-xl">Share Your Experience</h3>
                     <button onClick={() => setShowForm(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                     </button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="p-6 space-y-4">
                     <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Your Name</label>
                        <input 
                           required
                           type="text" 
                           value={newName}
                           onChange={e => setNewName(e.target.value)}
                           className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                           placeholder="John Doe"
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Role / Company (Optional)</label>
                        <input 
                           type="text" 
                           value={newRole}
                           onChange={e => setNewRole(e.target.value)}
                           className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                           placeholder="CEO at Company"
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Rating</label>
                        <div className="flex gap-2">
                           {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                 key={star}
                                 type="button"
                                 onClick={() => setNewRating(star)}
                                 className="focus:outline-none transition-transform hover:scale-110"
                              >
                                 <Star 
                                    size={24} 
                                    className={star <= newRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} 
                                 />
                              </button>
                           ))}
                        </div>
                     </div>
                     <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Review</label>
                        <textarea 
                           required
                           value={newReview}
                           onChange={e => setNewReview(e.target.value)}
                           rows={3}
                           className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                           placeholder="Tell us what you liked..."
                        />
                     </div>
                     <button 
                        type="submit" 
                        className="w-full py-3 bg-accent text-white font-bold rounded-lg hover:bg-amber-600 transition-colors flex items-center justify-center"
                     >
                        <Send className="w-4 h-4 mr-2" /> Submit Review
                     </button>
                  </form>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </section>
  );
};

export default ReviewsSection;