"use client";
import Image from "next/image";
import { motion, MotionConfig } from "framer-motion";

export function Reveal({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>{children}</motion.div></MotionConfig>;
}
export function Heading({ title, text, as: Tag = "h2" }: { title: string; text?: string; as?: "h1" | "h2" }) {
  return <div className="mx-auto mb-12 max-w-2xl text-center"><Tag className="text-3xl font-bold text-navy md:text-4xl">{title}</Tag>{text && <p className="mt-4 text-muted">{text}</p>}</div>;
}
export function Photo({ src, alt, className = "", eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  return <div className={`relative overflow-hidden rounded-2xl bg-light ${className}`}>
    {src ? <Image src={src} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" loading={eager ? "eager" : "lazy"} className="object-cover" /> : <span className="absolute inset-0 grid place-items-center p-4 text-center text-sm text-primary">Photo: {alt}</span>}
  </div>;
}