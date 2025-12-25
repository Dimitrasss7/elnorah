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
          {/* Outer rings - blue/white stars */}
          <div className="absolute w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border-2 border-gold-500/20 animate-pulse-vortex opacity-40" />
          
          {/* Mid rings - gold layers */}
          <div className="absolute w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-500/40 animate-pulse-vortex-delayed opacity-50" />
          <div className="absolute w-[550px] h-[550px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-500/60 animate-pulse-vortex-delayed-2 opacity-60" />
          
          {/* Inner rings - brighter gold */}
          <div className="absolute w-[380px] h-[380px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border-2 border-gold-500/80 animate-pulse-vortex opacity-70 shadow-[0_0_20px_rgba(212,175,55,0.3)]" />
          <div className="absolute w-[240px] h-[240px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full border border-gold-300/80 animate-pulse-vortex-delayed opacity-80 shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
          
          {/* Center glow */}
          <div className="absolute w-[120px] h-[120px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 rounded-full bg-gradient-to-br from-gold-300 to-gold-500 animate-pulse-vortex-fast opacity-40 blur-2xl shadow-[0_0_40px_rgba(212,175,55,0.6)]" />
          
          {/* Spiral lines */}
          <svg className="absolute w-[900px] h-[900px] -translate-x-1/2 -translate-y-1/2 top-0 left-0 animate-spin-slow opacity-30" viewBox="0 0 200 200">
            <circle cx="100" cy="100" r="80" fill="none" stroke="rgb(212, 175, 55)" strokeWidth="0.5" opacity="0.3" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="rgb(212, 175, 55)" strokeWidth="0.5" opacity="0.4" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="rgb(212, 175, 55)" strokeWidth="0.5" opacity="0.5" />
            <path d="M100,20 Q150,100 100,180 Q50,100 100,20" fill="none" stroke="rgb(212, 175, 55)" strokeWidth="0.5" opacity="0.2" />
          </svg>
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
