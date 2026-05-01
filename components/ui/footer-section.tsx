"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Sparkles, Instagram, Twitter, Linkedin, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export function FooterSection() {
  const companyLinks = [
    { href: "#about", label: "About Us" },
    { href: "#", label: "Careers" },
    { href: "#", label: "Our Process" },
    { href: "#", label: "News & Press" },
  ]

  const serviceLinks = [
    { href: "#", label: "Cake & Bakery" },
    { href: "#", label: "Cookies & Pastries" },
    { href: "#", label: "Coffee & Chocolate" },
    { href: "#", label: "Milkshake" },
  ]

  const resourceLinks = [
    { href: "#", label: "Blog" },
    { href: "#", label: "Case Studies" },
    { href: "#", label: "Guides & Tutorials" },
    { href: "#", label: "FAQ" },
  ]

  const legalLinks = [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Cookie Policy" },
  ]

  const socialLinks = [
    { icon: <Instagram className="size-5" />, label: "Instagram", href: "#" },
    { icon: <Twitter className="size-5" />, label: "Twitter", href: "#" },
    { icon: <Linkedin className="size-5" />, label: "LinkedIn", href: "#" },
    { icon: <Github className="size-5" />, label: "GitHub", href: "#" },
  ]

  return (
    <footer className="w-full border-t bg-muted/50 border-border">
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="grid gap-8 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-4 lg:gap-12"
        >
          {/* Brand Section */}
          <div className="space-y-6 lg:col-span-1">
            <Link href="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="size-10 rounded-3xl bg-primary flex items-center justify-center"
              >
                <Sparkles className="size-5 text-primary-foreground" />
              </motion.div>
              <span className="font-bold text-xl">Nozomu Cake</span>
            </Link>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              We create beautiful cake, professional baker with a passion of love to share our favor to customers.
            </p>
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.div 
                  key={index} 
                  whileHover={{ y: -5, scale: 1.1 }} 
                  whileTap={{ scale: 0.9 }}
                >
                  <Link 
                    href={social.href} 
                    className="flex items-center justify-center size-10 rounded-3xl border border-border text-muted-foreground hover:text-foreground hover:border-primary hover:bg-muted transition-all duration-300"
                  >
                    {social.icon}
                    <span className="sr-only">{social.label}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-4">
            <div>
              <h3 className="text-base md:text-lg font-medium mb-4">Company</h3>
              <nav className="flex flex-col space-y-3">
                {companyLinks.map((link, index) => (
                  <Link 
                    key={index} 
                    href={link.href} 
                    className="text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-medium mb-4">Services</h3>
              <nav className="flex flex-col space-y-3">
                {serviceLinks.map((link, index) => (
                  <Link 
                    key={index} 
                    href={link.href} 
                    className="text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-medium mb-4">Resources</h3>
              <nav className="flex flex-col space-y-3">
                {resourceLinks.map((link, index) => (
                  <Link 
                    key={index} 
                    href={link.href} 
                    className="text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h3 className="text-base md:text-lg font-medium mb-4">Legal</h3>
              <nav className="flex flex-col space-y-3">
                {legalLinks.map((link, index) => (
                  <Link 
                    key={index} 
                    href={link.href} 
                    className="text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-6 lg:col-span-1">
            <h3 className="text-base md:text-lg font-medium">Subscribe to our newsletter</h3>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              Stay updated with our latest projects, design tips, and company news.
            </p>
            <form className="space-y-3">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="rounded-3xl h-12"
              />
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button type="submit" size="lg" className="w-full rounded-3xl h-12">
                  Subscribe
                </Button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="border-t border-border">
          <div className="flex flex-col items-center justify-between gap-4 px-4 py-6 md:px-6 md:h-16 md:flex-row md:py-0">
            <p className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
              &copy; {new Date().getFullYear()} Nozomu Cake. All rights reserved.
            </p>
            <p className="text-xs md:text-sm text-muted-foreground text-center md:text-right">
              Bakery cooking passion in love and favor.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}