import { motion } from "framer-motion";
import { StarryBackground } from "@/components/StarryBackground";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { useCreateContactMessage } from "@/hooks/use-contact";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema } from "@shared/schema";
import { type InsertContactMessage } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Quote, Sparkles, Star, ArrowRight } from "lucide-react";

import logoImg from "@assets/IMG_4795_1766680566794.JPG";

export default function Home() {
  const mutation = useCreateContactMessage();
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset(),
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const stagger = {
    visible: { transition: { staggerChildren: 0.2 } }
  };

  return (
    <div className="min-h-screen relative text-foreground overflow-x-hidden font-sans">
      <StarryBackground />
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background pointer-events-none" />
        
        {/* Animated Cosmic Vortex */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          {/* Perfect concentric circles - outer to inner */}
          <div className="absolute w-[1000px] h-[1000px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-500/15 animate-vortex-pull opacity-50" />
          <div className="absolute w-[850px] h-[850px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-500/25 animate-vortex-pull-delay-1 opacity-60" />
          <div className="absolute w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border-2 border-gold-500/40 animate-vortex-pull-delay-2 opacity-65" />
          <div className="absolute w-[550px] h-[550px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-500/55 animate-vortex-pull-delay-3 opacity-70" />
          <div className="absolute w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border-2 border-gold-500/70 animate-vortex-pull-delay-4 opacity-75 shadow-[0_0_25px_rgba(212,175,55,0.4)]" />
          <div className="absolute w-[250px] h-[250px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-300/80 animate-vortex-pull-delay-5 opacity-85 shadow-[0_0_20px_rgba(212,175,55,0.6)]" />
          
          {/* Center core glow - pulsing bright */}
          <div className="absolute w-[140px] h-[140px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full bg-gradient-radial from-gold-300 via-gold-500 to-transparent animate-vortex-core-pulse opacity-50 blur-xl shadow-[0_0_50px_rgba(212,175,55,0.8)]" />
          
          {/* Lightning bolts - animated energy lines */}
          <svg className="absolute w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 animate-vortex-lightning" viewBox="0 0 280 280">
            {/* Vertical lightning */}
            <path d="M140,30 L142,60 L138,80 L145,110 L135,140 L142,170 L138,200 L140,250" 
              fill="none" stroke="rgb(212, 175, 55)" strokeWidth="2" opacity="0.8" 
              strokeLinecap="round" filter="drop-shadow(0 0 3px rgba(212, 175, 55, 0.8))" />
            {/* Cross lightning */}
            <path d="M50,140 L80,138 L110,145 L140,140 L170,145 L200,138 L230,140" 
              fill="none" stroke="rgb(212, 175, 55)" strokeWidth="2" opacity="0.6" 
              strokeLinecap="round" filter="drop-shadow(0 0 3px rgba(212, 175, 55, 0.6))" />
            {/* Diagonal lightning - top-right */}
            <path d="M100,60 L120,85 L140,110 L155,135 L165,160" 
              fill="none" stroke="rgb(212, 175, 55)" strokeWidth="1.5" opacity="0.5" 
              strokeLinecap="round" filter="drop-shadow(0 0 2px rgba(212, 175, 55, 0.5))" />
            {/* Diagonal lightning - top-left */}
            <path d="M180,60 L160,85 L140,110 L125,135 L115,160" 
              fill="none" stroke="rgb(212, 175, 55)" strokeWidth="1.5" opacity="0.5" 
              strokeLinecap="round" filter="drop-shadow(0 0 2px rgba(212, 175, 55, 0.5))" />
          </svg>
          
          {/* Spiral rotation overlay */}
          <svg className="absolute w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 animate-vortex-spin opacity-25" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="vortexGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgb(212, 175, 55)" stopOpacity="0.6"/>
                <stop offset="100%" stopColor="rgb(212, 175, 55)" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d="M100,20 Q120,50 100,80 Q70,100 100,130 Q140,140 130,180" 
              fill="none" stroke="url(#vortexGrad)" strokeWidth="1.5" />
            <path d="M100,20 Q80,50 100,80 Q130,100 100,130 Q60,140 70,180" 
              fill="none" stroke="url(#vortexGrad)" strokeWidth="1.5" />
          </svg>
          
          {/* Starburst particles - inner energy */}
          <div className="absolute w-[180px] h-[180px] -translate-x-1/2 -translate-y-1/2 top-0 left-0">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute w-[2px] h-[60px] bg-gradient-to-b from-gold-300 to-transparent origin-bottom animate-vortex-pulse-ray"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `rotate(${i * 45}deg) translateY(-40px)`,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="flex flex-col items-center gap-8"
          >
            <motion.div variants={fadeInUp} className="mb-6">
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-2 border-primary/20 p-2 relative">
                <div className="absolute inset-0 rounded-full border border-primary/40 animate-pulse" />
                <img 
                  src={logoImg} 
                  alt="ELNORAH Seal" 
                  className="w-full h-full rounded-full object-cover shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                />
              </div>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight gold-text text-glow"
            >
              Магия сознания
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl font-display"
            >
              Отражение твоей энергии, силы и воли
            </motion.p>

            <motion.div variants={fadeInUp} className="pt-8">
              <a 
                href="https://getcourse.ru" 
                target="_blank"
                className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full border border-primary/50 text-primary transition-all hover:border-primary hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
              >
                <div className="absolute inset-0 w-0 bg-primary transition-all duration-[250ms] ease-out group-hover:w-full opacity-10" />
                <span className="relative flex items-center gap-2 font-medium tracking-widest uppercase text-sm">
                  Войти в мир знаний <Sparkles className="w-4 h-4" />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-[1px] h-24 bg-gradient-to-b from-transparent to-primary/50" />
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="philosophy" className="py-24 px-4 bg-black/30">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              "Пробуди Свет внутри",
              "Магия начинается с Осознания",
              "Возвращай себе силу",
              "Где тишина — там сила"
            ].map((motto, i) => (
              <div 
                key={i} 
                className="group p-8 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-500 rounded-xl text-center flex flex-col items-center justify-center gap-4 min-h-[200px]"
              >
                <Star className="w-6 h-6 text-primary/40 group-hover:text-primary transition-colors" />
                <p className="font-serif text-xl md:text-2xl leading-relaxed italic text-foreground/80 group-hover:text-primary/90 transition-colors">
                  {motto}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-4 relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              {/* Using Logo as placeholder for teacher photo if no other asset */}
              <img 
                src={logoImg} 
                alt="Eleonora" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80" 
              />
              <div className="absolute bottom-8 left-8 z-20">
                <h3 className="text-3xl font-serif text-primary mb-2">Элеонора</h3>
                <p className="text-sm tracking-widest uppercase text-white/60">Основатель ELNORAH</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-8 -left-8 w-24 h-24 border-t-2 border-l-2 border-primary/30 rounded-tl-3xl" />
            <div className="absolute -bottom-8 -right-8 w-24 h-24 border-b-2 border-r-2 border-primary/30 rounded-br-3xl" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold">
              Путь к <span className="text-primary italic">Гармонии</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                В каждом из нас скрыта сила, способная менять реальность. Моя миссия — помочь тебе найти ключ к этой силе. 
                Через древние знания Таро, работу с энергией и глубокие медитации мы возвращаемся к истокам.
              </p>
              <p>
                Здесь нет случайных людей. Если ты здесь — значит, твоя душа ищет ответы. 
                Мы не просто учим картам или ритуалам. Мы учим слышать себя, видеть знаки и управлять своей судьбой.
              </p>
            </div>
            <div className="pt-4">
              <div className="h-[1px] w-24 bg-primary/50 mb-8" />
              <p className="font-display text-2xl text-foreground/80">
                "Твоя сила всегда была с тобой. Пришло время ее пробудить."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-32 px-4 bg-gradient-to-b from-transparent to-black/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Голоса учеников</h2>
            <div className="w-16 h-[2px] bg-primary mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Елена М.",
                loc: "Рига",
                text: "Новичок в эзотерике, но была приятно удивлена количеством знаний. Медитации — особый вид искусства, который меняет состояние за минуты."
              },
              {
                name: "Юлия Ч.",
                loc: "Москва",
                text: "Элеонора объясняет Таро как родной язык. Карты перестают быть просто картинками, они начинают говорить с тобой."
              },
              {
                name: "Константин",
                loc: "Санкт-Петербург",
                text: "Ты открыла двери в мир Таро и рун. Ты изменила мою жизнь, я больше не боюсь Тьмы, я научился видеть в ней ресурс."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/[0.03] border border-white/5 p-8 rounded-2xl relative group hover:border-primary/30 transition-colors"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-primary/10 group-hover:text-primary/30 transition-colors" />
                <p className="text-muted-foreground mb-8 leading-relaxed relative z-10">"{item.text}"</p>
                <div>
                  <h4 className="font-serif text-lg font-bold text-foreground">{item.name}</h4>
                  <span className="text-xs uppercase tracking-wider text-primary/70">{item.loc}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto bg-gradient-to-br from-primary/10 via-black to-primary/5 border border-primary/20 rounded-3xl p-12 md:p-20 relative overflow-hidden">
          {/* Ambient light effects */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Готов начать путь?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Скоро мы откроем врата в мир медитаций, эзотерики и познания своего пути. Не упусти момент.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://getcourse.ru"
              target="_blank"
              className="px-8 py-4 bg-primary text-black font-bold tracking-widest uppercase rounded-full hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/20"
            >
              Узнать о курсах
            </a>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 bg-transparent border border-white/20 text-foreground font-bold tracking-widest uppercase rounded-full hover:bg-white/5 transition-colors"
            >
              Связаться
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-24 px-4 max-w-xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-serif font-bold mb-2">Напишите нам</h2>
          <p className="text-muted-foreground">Оставьте сообщение, и мы ответим на ваши вопросы</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-white/[0.02] p-8 rounded-2xl border border-white/5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-primary/80">Имя</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Как к вам обращаться" 
                      className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors h-12" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-primary/80">Email</FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="ваша@почта.com" 
                      className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors h-12" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-primary/80">Сообщение</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Ваш вопрос или комментарий..." 
                      className="bg-white/5 border-white/10 focus:border-primary/50 transition-colors min-h-[150px]" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              disabled={mutation.isPending}
              className="w-full h-12 bg-gradient-to-r from-[#BF953F] to-[#B38728] hover:opacity-90 text-black font-bold tracking-wider text-base"
            >
              {mutation.isPending ? "Отправка..." : "Отправить"} <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </form>
        </Form>
      </section>

      <Footer />
    </div>
  );
}
