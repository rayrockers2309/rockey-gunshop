"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroHighlight, Highlight } from "../ui/hero-highlight"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center px-4 py-8 md:py-10 lg:py-5 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto">
        <div className="border border-border rounded-3xl bg-gradient-to-br from-background to-muted/30 p-6 md:p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="flex flex-col justify-center space-y-6 text-center lg:text-left"
            >
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center justify-center lg:justify-start rounded-3xl bg-muted px-4 py-2 text-sm font-medium"
                >
                  <Zap className="mr-2 size-4" />
                  Karena Setiap Kue Punya Cerita
                </motion.div>

                <HeroHighlight>
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: [20, -5, 0] }}
                    transition={{ duration: 0.5, ease: [0.4, 0.0, 0.2, 1] }}
                    className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-4xl font-bold text-neutral-700 dark:text-white leading-tight lg:leading-snug"
                  > Aroma Kue lebih nyata dari mimpi.
                    Tiap gigitan membawa kenangan manis,
                    namun
                    {" "}
                    <Highlight className="text-black dark:text-white">
                     Nozomu ialah cerita yang tak akan dilupakan oleh waktu.
                    </Highlight>
                  </motion.h1>
                </HeroHighlight>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="max-w-2xl text-base md:text-lg lg:text-xl text-muted-foreground mx-auto lg:mx-0"
                >
                  Nozomu Cake menghadirkan kelezatan kue handmade yang lembut dan natural hingga sempurna untuk pelanggan, coffee shop, dan reseller.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Button size="lg" className="rounded-3xl group min-w-[140px]">
                  Pesan Sekarang
                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
                  </motion.span>
                </Button>
                <Button variant="outline" size="lg" className="rounded-3xl min-w-[140px]">
                  Lihat Produk Kami
                </Button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-center"
            >
              <div className="relative w-full max-w-lg aspect-[4/3] overflow-hidden rounded-3xl">
                <Image
                  src="https://raw.githubusercontent.com/rayrockers2309/Gambar-online/refs/heads/main/nozomuaset/lendingpage/imgi_7_491497841_17947740008974138_8419872461315648922_n.jpg"
                  alt="Hero Image"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}