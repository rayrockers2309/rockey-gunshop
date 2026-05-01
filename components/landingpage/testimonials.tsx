"use client"

import { motion } from "framer-motion"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemFadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function TestimonialsSection() {
  const testimonials = [
    {
      quote:
        "Setiap kali beli Nozomu Cake, rasanya selalu fresh dan lembut banget. Enggak cuma enak, tapi terasa dibuat dengan hati.",
      author: "Rina A.",
      company: "Pelanggan Setia",
    },
    {
      quote:
        "Kami jual Nozomu Cake di coffee shop, dan pelanggan selalu balik lagi cuma buat kue ini. Rasanya beda — lembut dan autentik banget!",
      author: "Bima, Owner Kopi Tengah Hari",
      company: "Partner Coffee Shop",
    },
    {
      quote:
        "Sebagai reseller, saya suka karena kualitasnya konsisten. Packaging-nya rapi, rasanya selalu sama enaknya meski dikirim jauh.",
      author: "Lestari W.",
      company: "Reseller Nozomu Cake",
    },
    {
      quote:
        "Pertama kali coba varian matcha roll-nya langsung jatuh cinta. Manisnya pas, dan teksturnya lembut banget. Favorit keluarga sekarang!",
      author: "Andri P.",
      company: "Pelanggan Baru",
    },
  ]

  return (
    <section className="w-full py-12 md:py-16 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="border border-border rounded-3xl bg-muted/20 p-6 md:p-8 lg:p-12"
        >
          {/* Header Section */}
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-12 lg:mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-3xl bg-background px-4 py-2 text-sm font-medium"
            >
              Testimoni
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Apa Kata Pelanggan Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-3xl text-base md:text-lg lg:text-xl text-muted-foreground"
            >
              Because every smile starts from something sweet.
            </motion.p>
          </div>

          {/* Testimonials Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemFadeIn}
                whileHover={{ y: -10 }}
                className="flex flex-col justify-between rounded-3xl border bg-background p-6 md:p-8 shadow-sm min-h-[280px]"
              >
                <div>
                  <div className="flex gap-1 text-yellow-500 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="size-5"
                      >
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-base md:text-lg font-medium leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>
                </div>
                <div className="mt-6 flex items-center">
                  <div className="size-10 md:size-12 rounded-full bg-muted flex-shrink-0"></div>
                  <div className="ml-4">
                    <p className="font-medium text-sm md:text-base">{testimonial.author}</p>
                    <p className="text-xs md:text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}