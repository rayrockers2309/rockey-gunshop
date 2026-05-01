"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  ArrowRight,
  Sparkles,
  Zap,
  Palette,
  Code,
  LineChart,
  MessageSquare,
} from "lucide-react"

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

export function ServicesSection() {
  const services = [
    {
      icon: <Palette className="size-8 md:size-10 text-primary" />,
      title: "Integritas dalam Setiap Proses",
      description:
        "Kami menjaga keaslian setiap resep dengan bahan alami tanpa pengawet, dibuat handmade dengan sentuhan hati.",
    },
    {
      icon: <Code className="size-8 md:size-10 text-primary" />,
      title: "Cita Rasa Kue yang Autentik",
      description:
        "Menghadirkan kelembutan khas Jepang di setiap lapisan kue — ringan, manis, dan seimbang dalam rasa.",
    },
    {
      icon: <Sparkles className="size-8 md:size-10 text-primary" />,
      title: "Kualitas yang Konsisten",
      description:
        "Dari oven hingga tangan pelanggan, kami memastikan setiap produk selalu segar, lezat, dan tampil sempurna.",
    },
    {
      icon: <Zap className="size-8 md:size-10 text-primary" />,
      title: "Kemitraan yang Hangat",
      description:
        "Bersinergi dengan coffee shop dan reseller untuk menghadirkan kelezatan Nozomu Cake di lebih banyak tempat.",
    },
    {
      icon: <LineChart className="size-8 md:size-10 text-primary" />,
      title: "Pemasaran yang Efektif dan Kreatif",
      description:
        "Kami membantu Anda menjangkau audiens target dan mengembangkan bisnis Anda dengan strategi pemasaran berbasis data.",
    },
    {
      icon: <MessageSquare className="size-8 md:size-10 text-primary" />,
      title: "Inovasi Tanpa Henti",
      description:
        "Kami terus berkreasi menghadirkan varian rasa baru tanpa mengorbankan nilai dan kualitas yang kami junjung.",
    },
  ]

  return (
    <section id="services" className="w-full py-12 md:py-16 lg:py-24">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="border bg-muted/60 border-border rounded-3xl p-6 md:p-8 lg:p-12"
        >
          {/* Header Section */}
          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-12 lg:mb-20">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Visi & Misi Kami
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-3xl bg-muted px-4 py-2 text-xl font-medium"
            >
              Visi
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-4xl text-base md:text-lg lg:text-xl text-muted-foreground"
            >
              Menjadi toko roti dan kue yang dipercaya karena integritas dalam rasa, kualitas, dan kehangatan setiap 
              ciptaan kami dengan menghadirkan kebahagiaan sederhana di setiap gigitan.
            </motion.p>
          </div>

          <div className="flex flex-col items-center justify-center space-y-6 text-center mb-12 lg:mb-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block rounded-3xl bg-muted px-4  text-xl font-medium"
            >
              Misi
            </motion.div>
          </div>

          {/* Services Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={itemFadeIn}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="group relative overflow-hidden rounded-3xl border p-6 lg:p-8 shadow-sm transition-all hover:shadow-md bg-background/80"
              >
                <div className="absolute -right-20 -top-20 size-40 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300"></div>
                <div className="relative space-y-4">
                  <div className="mb-6">{service.icon}</div>
                  <h3 className="text-lg md:text-xl font-bold">{service.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <Link
                    href="#"
                    className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                  >
                    Learn more
                  </Link>
                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <ArrowRight className="size-4 text-primary" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}