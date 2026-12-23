import { useLanguage } from '@/hooks/useLanguage';
import {
  Bot,
  Building2,
  Feather,
  MessageCircle,
  Type,
  Pill,
  BookOpen,
  Trophy,
  Terminal,
  ListOrdered,
  Database,
  ShieldCheck,
  ArrowUpRight,
  Github,
} from 'lucide-react';

interface Project {
  key: string;
  icon: React.ElementType;
  color: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
}

interface PublishedItem {
  key: string;
  url: string;
}

export default function Projects() {
  const { t } = useLanguage();

  const projects: Project[] = [
    {
      key: 'rscholar',
      icon: BookOpen,
      color: 'from-purple-500 to-indigo-600',
      tags: ['Multi-Agent', 'RAG', 'Python Stdlib', 'Apache-2.0'],
      link: 'https://github.com/abdulrhmana278-blip/rscholar',
      linkLabel: 'GitHub',
    },
    {
      key: 'khatbench',
      icon: Trophy,
      color: 'from-amber-500 to-orange-600',
      tags: ['Benchmark', 'Kaggle', 'DOI', 'Calligraphy'],
      link: 'https://www.kaggle.com/benchmarks/abdulrhmanamr47/arabic-calligraphy-benchmark-v1',
      linkLabel: 'Kaggle',
    },
    {
      key: 'vetpy',
      icon: Terminal,
      color: 'from-emerald-500 to-teal-600',
      tags: ['CLI', 'Python', 'PyPI', 'MIT'],
      link: 'https://pypi.org/project/vetpy/',
      linkLabel: 'PyPI',
    },
    {
      key: 'linez',
      icon: ListOrdered,
      color: 'from-sky-500 to-cyan-600',
      tags: ['CLI', 'Termux', 'PyPI', 'MIT'],
      link: 'https://pypi.org/project/linez/',
      linkLabel: 'PyPI',
    },
    {
      key: 'argus',
      icon: Bot,
      color: 'from-purple-500 to-purple-600',
      tags: ['Multi-Agent', 'Python', 'LangChain'],
    },
    {
      key: 'yaqut',
      icon: Feather,
      color: 'from-pink-500 to-rose-600',
      tags: ['Multi-Agent', 'RAG', 'Embeddings', 'Vector DB'],
    },
    {
      key: 'vira',
      icon: Building2,
      color: 'from-cyan-500 to-blue-600',
      tags: ['Multi-Agent', 'Python', 'LangChain'],
    },
    {
      key: 'stok',
      icon: MessageCircle,
      color: 'from-green-500 to-emerald-600',
      tags: ['WhatsApp API', 'AI Agents', 'Automation'],
    },
    {
      key: 'nlp',
      icon: Type,
      color: 'from-purple-500 to-blue-600',
      tags: ['Arabic NLP', 'Data Annotation', '250K Context'],
    },
    {
      key: 'pharm',
      icon: Pill,
      color: 'from-cyan-500 to-purple-600',
      tags: ['Multi-Agent', 'RAG', 'Vector DB'],
    },
    {
      key: 'minivecdb',
      icon: Database,
      color: 'from-orange-500 to-red-600',
      tags: ['Rust', 'Vector DB', 'Embedded'],
    },
    {
      key: 'agentwatch',
      icon: ShieldCheck,
      color: 'from-indigo-500 to-purple-600',
      tags: ['HITL', 'Guardrails', 'Python', 'FastAPI'],
    },
  ];

  const published: PublishedItem[] = [
    {
      key: 'modelArabic',
      url: 'https://huggingface.co/Abdulrhman472001/qwen2.5-1.5b-arabic-language-lora',
    },
    {
      key: 'modelCalligraphyV2',
      url: 'https://huggingface.co/Abdulrhman472001/qwen2.5-1.5b-calligraphy-lora-v2',
    },
    {
      key: 'modelCalligraphyOrnament',
      url: 'https://huggingface.co/Abdulrhman472001/qwen2.5-1.5b-calligraphy-ornament-lora',
    },
    {
      key: 'dsArabicMultitask',
      url: 'https://huggingface.co/datasets/Abdulrhman472001/arabic-language-multitask-dataset',
    },
    {
      key: 'dsDialects',
      url: 'https://huggingface.co/datasets/Abdulrhman472001/Multi-Task-Arabic-Dialects-Dataset',
    },
    {
      key: 'dsCalligraphyOrnament',
      url: 'https://huggingface.co/datasets/Abdulrhman472001/arabic-calligraphy-ornament-multimodal-dataset',
    },
    {
      key: 'dsHeritage',
      url: 'https://huggingface.co/datasets/Abdulrhman472001/islamic-heritage-archaeology-dataset',
    },
    {
      key: 'dsElrfaiImages',
      url: 'https://huggingface.co/datasets/Abdulrhman472001/image-calligraphy-mohammed-elrfai',
    },
    {
      key: 'dsHospitalPharma',
      url: 'https://www.kaggle.com/datasets/abdulrhmanamr47/hospital-pharma',
    },
    {
      key: 'paperKhatBench',
      url: 'https://zenodo.org/records/25054403',
    },
  ];

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <span className="inline-block px-4 py-2 rounded-full glass text-sm text-purple-400 mb-4">
            {t('projects.title') as string}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{t('projects.subtitle') as string}</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const title = t(`projects.items.${project.key}.title`) as string;
            const description = t(`projects.items.${project.key}.description`) as string;
            const isRepo = project.link?.includes('github.com') ?? false;

            return (
              <div
                key={project.key}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
                className="group relative h-full"
              >
                <div className="relative h-full glass rounded-3xl p-8 card-hover overflow-hidden">
                  {/* Gradient Border Effect */}
                  <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                    {title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed mb-6">
                    {description}
                  </p>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs bg-white/5 text-gray-400 border border-white/10 group-hover:border-purple-500/30 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Project Link */}
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      {isRepo && <Github className="w-4 h-4" />}
                      <span className="text-sm font-medium">
                        {project.linkLabel ?? 'GitHub'}
                      </span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {/* Decorative Corner */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                    <div className={`absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br ${project.color} opacity-20 rounded-full group-hover:scale-150 transition-transform duration-700`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Published models, datasets and paper */}
        <div className="mt-20" data-aos="fade-up">
          <p className="text-center text-sm text-purple-400 mb-6">
            {t('projects.publishedTitle') as string}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {published.map((item) => (
              <a
                key={item.key}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                title={t(`projects.published.${item.key}.desc`) as string}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-gray-300 border border-white/10 hover:border-purple-500/40 hover:text-purple-300 transition-colors"
              >
                <span>{t(`projects.published.${item.key}.label`) as string}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
