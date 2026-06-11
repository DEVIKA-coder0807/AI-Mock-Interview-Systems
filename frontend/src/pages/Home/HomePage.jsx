import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Clock3, Users } from 'lucide-react';
import Button from '../../components/ui/Button.jsx';

const features = [
  { icon: ShieldCheck, title: 'Smart feedback', description: 'Receive AI-driven scoring and improvement suggestions after every session.' },
  { icon: Clock3, title: 'Real interview timing', description: 'Work with a timer and voice transcription for authentic practice runs.' },
  { icon: Users, title: 'Career-focused journeys', description: 'Customize interviews for role, experience, and type.' }
];

const testimonials = [
  { name: 'Mia Chen', quote: 'This platform transformed how I prepare. I feel more confident and ready for every question.' },
  { name: 'Ravi Patel', quote: 'The analytics dashboard helps me track progress with real insight. The UI feels premium and fast.' }
];

const HomePage = () => (
  <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_35%),_radial-gradient(circle_at_bottom_right,_rgba(139,92,246,0.16),_transparent_30%)] px-4 py-10 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl space-y-16">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-2 text-sm text-brand-100">
            <Sparkles className="h-4 w-4" />
            Premium mock interviews for modern teams.
          </div>
          <div className="space-y-6">
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-slate-100 sm:text-6xl">
              Turn interview practice into performance with AI feedback and analytics.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-400">
              Practice with tailored interview prompts, speech-to-text coaching, and progress dashboards designed to help you land the next role.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
            <Link to="/login">
              <Button variant="secondary">Sign In</Button>
            </Link>
          </div>
        </div>
        <div className="rounded-[32px] border border-slate-800/80 bg-slate-950/70 p-8 shadow-soft backdrop-blur-xl">
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-5">
                    <Icon className="h-6 w-6 text-brand-400" />
                    <h3 className="mt-4 text-lg font-semibold text-slate-100">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
            <div className="rounded-3xl border border-slate-800/90 bg-slate-900/80 p-6">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">How it works</p>
              <ol className="mt-6 space-y-4 text-slate-400">
                <li className="rounded-3xl bg-slate-950/80 p-4">Choose your role, experience, and interview type.</li>
                <li className="rounded-3xl bg-slate-950/80 p-4">Practice with AI-generated questions and record your answers.</li>
                <li className="rounded-3xl bg-slate-950/80 p-4">Review scores, feedback, and performance analytics.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="space-y-8">
        <h2 className="text-3xl font-semibold text-slate-100">Trusted by coaching teams and job seekers</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {testimonials.map((testimonial) => (
            <motion.blockquote
              key={testimonial.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl border border-slate-800/80 bg-slate-950/85 p-8 shadow-soft"
            >
              <p className="text-xl leading-8 text-slate-100">“{testimonial.quote}”</p>
              <footer className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-500">{testimonial.name}</footer>
            </motion.blockquote>
          ))}
        </div>
      </section>
    </div>
  </main>
);

export default HomePage;
