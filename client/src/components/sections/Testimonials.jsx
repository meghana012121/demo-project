import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { fetchTestimonials } from '../../services/api';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export const Testimonials = () => {
  const { data: testimonials = [], isLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: fetchTestimonials,
  });

  return (
    <section id="testimonials" className="py-24 relative bg-[var(--bg-secondary)]/50 border-y border-[var(--border-color)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 font-semibold">
            Colleague & Executive Endorsements
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4 gradient-text">
            Client & Peer Recommendations
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-secondary)]">
            What engineering VPs, founders, and lead designers say about working with me.
          </p>
        </div>

        {/* Swiper Slider */}
        <div className="max-w-4xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
            }}
            className="pb-14"
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item._id || item.author}>
                <div className="h-full p-8 rounded-2xl glass-card border border-[var(--border-color)] flex flex-col justify-between hover:border-indigo-500/40 transition-all duration-300">
                  <div>
                    {/* Rating Stars & Quote Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex gap-1 text-amber-400">
                        {[...Array(item.rating || 5)].map((_, i) => (
                          <FaStar key={i} className="text-sm" />
                        ))}
                      </div>
                      <FaQuoteLeft className="text-2xl text-indigo-500/30" />
                    </div>

                    <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed italic mb-8">
                      "{item.quote}"
                    </p>
                  </div>

                  {/* Author Meta */}
                  <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-color)]">
                    <img
                      src={item.avatar}
                      alt={item.author}
                      className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30"
                    />
                    <div>
                      <h4 className="text-base font-bold text-[var(--text-primary)]">{item.author}</h4>
                      <p className="text-xs text-indigo-400 font-medium">
                        {item.title} <span className="text-[var(--text-muted)]">• {item.company}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};
