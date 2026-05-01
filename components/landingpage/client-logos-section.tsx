"use client"

import Image from "next/image"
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

export function ClientLogosSection() {
  return (
    <section id="clients" className="w-full py-12 md:py-16 lg:py-24">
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
              Trusted by
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Our Clients
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-3xl text-base md:text-lg lg:text-xl text-muted-foreground"
            >
              We've had the pleasure of working with some amazing companies
            </motion.p>
          </div>

          {/* Client Logos Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 max-w-6xl mx-auto"
          >
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                variants={itemFadeIn}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 },
                }}
                className="flex items-center justify-center group"
              >
                <div className="w-full rounded-3xl border border-border p-4 md:p-6 bg-background/80 hover:bg-background hover:shadow-md transition-all duration-300 group-hover:border-primary/20">
                  <div className="relative w-full aspect-[2/1] flex items-center justify-center">
                    <Image
                      src="https://raw.githubusercontent.com/designali-in/designali/2a5d38f658ab24084e3260cdba2259fdc44ae2cd/apps/www/public/placeholder.svg?height=80&width=160"
                      alt={`Client Logo ${i + 1}`}
                      width={160}
                      height={80}
                      className="w-full h-auto max-w-[120px] md:max-w-[160px] object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    />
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