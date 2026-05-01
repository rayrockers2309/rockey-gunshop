"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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

export function PortfolioSection() {
  return (
    <section id="work" className="w-full py-12 md:py-16 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="border border-border rounded-3xl bg-muted/30 p-6 md:p-8 lg:p-12"
        >
          {/* Header Section */}
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-12 lg:mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-3xl bg-muted px-4 py-2 text-sm font-medium"
            >
              Produk
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Produk Kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-3xl text-base md:text-lg lg:text-xl text-muted-foreground"
            >
              A showcase of our recent projects and collaborations
            </motion.p>
          </div>

          {/* Responsive Bento Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-4 md:gap-6 max-w-6xl mx-auto mb-12"
          >
            {/* Mobile: Stack vertically, Desktop: Bento grid */}
            <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-4 md:grid-rows-3 auto-rows-fr">
              {/* Large featured item */}
              <motion.div
                variants={itemFadeIn}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto min-h-[300px] md:min-h-[400px]"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100 z-10"></div>
                <Image
                  src="https://raw.githubusercontent.com/rayrockers2309/Gambar-online/refs/heads/main/nozomuaset/lendingpage/imgi_4_491247940_17947740392974138_6252528294999202382_n.jpg"
                  alt="Portfolio Item 1"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white opacity-0 transition-opacity group-hover:opacity-100 z-20">
                  <h3 className="text-xl font-bold mb-2">E-commerce Redesign</h3>
                  <p className="text-sm mb-4">A complete overhaul of an online retail platform</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-3xl bg-white/20 backdrop-blur-sm border-white/40 text-white hover:bg-white/30 w-fit"
                  >
                    Lihat semua produk <ArrowUpRight className="ml-2 size-4" />
                  </Button>
                </div>
              </motion.div>

              {/* Grid items for desktop, stacked for mobile */}
              {[
                { title: "Mobile App Design", desc: "UI/UX for a fitness tracking application" },
                { title: "Brand Identity", desc: "Complete rebrand for a tech startup" },
                { title: "Web Application", desc: "Dashboard design for a SaaS platform" },
                { title: "Marketing Campaign", desc: "Integrated digital campaign for product launch" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "group relative overflow-hidden rounded-3xl aspect-[4/3] md:aspect-auto min-h-[250px]",
                    index === 3 && "md:col-span-2"
                  )}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100 z-10"></div>
                  <Image
                    src={`https://raw.githubusercontent.com/rayrockers2309/Gambar-online/refs/heads/main/nozomuaset/lendingpage/imgi_3_491442500_17947741265974138_7771332552037272116_n.jpg?height=600&width=${index === 3 ? '1200' : '600'}`}
                    alt={`Portfolio Item ${index + 2}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 25vw, 20vw"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6 text-white opacity-0 transition-opacity group-hover:opacity-100 z-20">
                    <h3 className="text-lg md:text-xl font-bold mb-1">{item.title}</h3>
                    <p className="text-xs md:text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Button */}
          <div className="flex justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="rounded-3xl group">
                Lihat semua produk
                <motion.span
                  initial={{ x: 0 }}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                </motion.span>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}