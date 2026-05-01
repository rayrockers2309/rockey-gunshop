"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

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

export function AboutSection() {
  const teamMembers = [
    { name: "Selly", role: "Baker" },
    { name: "Ryan", role: "Lead Marketer" },
    { name: "Atha", role: "Designer" },
    { name: "Salsa", role: "Marketer" },
  ]

  return (
    <section id="about" className="w-full py-12 md:py-16 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="border border-border bg-muted/30 rounded-3xl p-6 md:p-8 lg:p-12"
        >
          {/* Main Content Grid */}
          <div className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 text-center lg:text-left"
            >
              <div className="inline-block rounded-3xl bg-muted px-4 py-2 text-sm font-medium">Tentang Kami</div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">Cerita Kami</h2>
              <div className="space-y-4 text-base md:text-lg text-muted-foreground">
                <p>
                  Dibentuk dari cinta terhadap rasa dan ketulusan dalam proses, Nozomu Cake lahir untuk menghadirkan kebahagiaan sederhana dari sepotong kue.
                  Kami memadukan resep tradisional Jepang dengan bahan alami tanpa pengawet, menciptakan cita rasa lembut yang jujur dan hangat di hati.
                </p>
                <p>
                  Bermula dari dapur kecil, kini Nozomu Cake tumbuh bersama pelanggan, coffee shop, dan reseller yang percaya pada nilai kami — bahwa kualitas bukan sekadar rasa, tapi juga kejujuran dalam setiap adonan.
                </p>
                <p>
                  Kami percaya, setiap kue memiliki cerita — dan cerita kami dimulai dari keinginan untuk berbagi manisnya momen bersama Anda.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button variant="outline" size="lg" className="rounded-3xl">
                  Lihat Cara Kami Membuatnya
                </Button>
                <Button variant="outline" size="lg" className="rounded-3xl">
                  Nikmati Setiap Manisnya
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center justify-center"
            >
              <div className="relative w-full max-w-lg aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="https://raw.githubusercontent.com/designali-in/designali/2a5d38f658ab24084e3260cdba2259fdc44ae2cd/apps/www/public/placeholder.svg?height=1080&width=1920"
                  alt="Team Photo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </motion.div>
          </div>

          {/* Team Section */}
          <div className="text-center lg:text-left">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-2xl sm:text-3xl font-bold tracking-tight mb-8"
            >
              Jumpa Tim Kami
            </motion.h3>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto"
            >
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  variants={itemFadeIn}
                  whileHover={{ y: -10 }}
                  className="group relative overflow-hidden rounded-3xl"
                >
                  <div className="aspect-[3/4] relative">
                    <Image
                      src="https://raw.githubusercontent.com/designali-in/designali/2a5d38f658ab24084e3260cdba2259fdc44ae2cd/apps/www/public/placeholder.svg?height=400&width=300"
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent p-4 text-white">
                      <h4 className="font-bold text-sm md:text-base">{member.name}</h4>
                      <p className="text-xs md:text-sm">{member.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}