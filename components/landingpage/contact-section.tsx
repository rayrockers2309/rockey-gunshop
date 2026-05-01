"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import {
  Mail,
  MapPin,
  Phone,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-12 md:py-16 lg:py-24">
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
              className="inline-block rounded-3xl bg-muted px-4 py-2 text-sm font-medium"
            >
              Narahubung
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Jalin Bisnis dengan kami
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-3xl text-base md:text-lg lg:text-xl text-muted-foreground"
            >
              Jika anda berkenan menjalin bisnis dengan kami, kami siap membantu anda dengan segala kebutuhan terkait produk dan layanan kami.
            </motion.p>
          </div>

          {/* Contact Content Grid */}
          <div className="grid gap-8 lg:gap-12 lg:grid-cols-2 items-start max-w-6xl mx-auto">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ x: 5 }} 
                  className="flex items-start gap-4 bg-muted/60 p-4 rounded-3xl border border-border/50 hover:border-border transition-all duration-300"
                >
                  <div className="rounded-3xl bg-muted p-3 flex-shrink-0">
                    <MapPin className="size-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-base md:text-lg">Our Location</h3>
                    <p className="text-sm md:text-base text-muted-foreground">123 Design Street, Creative City, 10001</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 5 }} 
                  className="flex items-start gap-4 p-4 bg-muted/60 rounded-3xl border border-border/50 hover:border-border transition-all duration-300"
                >
                  <div className="rounded-3xl bg-muted p-3 flex-shrink-0">
                    <Mail className="size-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-base md:text-lg">Email Us</h3>
                    <p className="text-sm md:text-base text-muted-foreground">hello@designstudio.com</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 5 }} 
                  className="flex items-start gap-4 bg-muted/60 p-4 rounded-3xl border border-border/50 hover:border-border transition-all duration-300"
                >
                  <div className="rounded-3xl bg-muted p-3 flex-shrink-0">
                    <Phone className="size-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-base md:text-lg">Call Us</h3>
                    <p className="text-sm md:text-base text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </motion.div>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h3 className="font-medium text-base md:text-lg">Follow Us</h3>
                <div className="flex space-x-3">
                  {[
                    { icon: <Instagram className="size-5" />, label: "Instagram", href: "#" },
                    { icon: <Twitter className="size-5" />, label: "Twitter", href: "#" },
                    { icon: <Linkedin className="size-5" />, label: "LinkedIn", href: "#" },
                    { icon: <Facebook className="size-5" />, label: "Facebook", href: "#" },
                  ].map((social, index) => (
                    <motion.div 
                      key={index} 
                      whileHover={{ y: -5, scale: 1.1 }} 
                      whileTap={{ scale: 0.9 }}
                    >
                      <Link
                        href={social.href}
                        className="flex items-center justify-center size-12 rounded-3xl border border-border text-muted-foreground hover:text-foreground hover:border-primary hover:bg-muted transition-all duration-300"
                      >
                        {social.icon}
                        <span className="sr-only">{social.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-border bg-muted/60 p-6 md:p-8 shadow-sm"
            >
              <div className="space-y-4 mb-6">
                <h3 className="text-xl md:text-2xl font-bold">Send Us a Message</h3>
                <p className="text-sm md:text-base text-muted-foreground">
                  Fill out the form below and we'll get back to you shortly.
                </p>
              </div>

              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="first-name"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      First name
                    </label>
                    <Input 
                      id="first-name" 
                      placeholder="Enter your first name" 
                      className="rounded-3xl h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <label
                      htmlFor="last-name"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Last name
                    </label>
                    <Input 
                      id="last-name" 
                      placeholder="Enter your last name" 
                      className="rounded-3xl h-12"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Email
                  </label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="Enter your email" 
                    className="rounded-3xl h-12"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Message
                  </label>
                  <Textarea 
                    id="message" 
                    placeholder="Enter your message" 
                    className="min-h-[120px] rounded-3xl resize-none"
                  />
                </div>
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button type="submit" size="lg" className="w-full rounded-3xl h-12">
                    Send Message
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}