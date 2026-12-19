import React from 'react';
import {
  Image as ImageIcon,
  Box,
  Tags,
  ClipboardCheck,
  ScanSearch,
  FileText,
  Download,
  Mail,
} from 'lucide-react';

/*
  WORK SAMPLES: put image files in /public/imaging/ and list them here:
  {
    title: 'Product photo cleanup',
    category: 'Photoshop',
    brief: 'Remove background, correct colour, keep soft shadow.',
    approach: 'Layer masks, curves for colour match, checked against the brief.',
    before: '/imaging/product-before.jpg',  // optional
    after: '/imaging/product-after.jpg',    // or use a single `image`
  }
*/
const samples = [];

const capabilities = [
  {
    icon: ImageIcon,
    title: 'Image editing in Adobe Photoshop',
    description:
      'Retouching, cleanup and compositing built on layers and masks, edited against a written brief and kept visually consistent across a set of images.',
  },
  {
    icon: Box,
    title: '3D work in Blender',
    description:
      'Working knowledge of 3D modelling in Blender, with attention to form, proportion and the detail a brief asks for.',
  },
  {
    icon: Tags,
    title: 'AI data annotation',
    description:
      'Labelling and reviewing data against detailed project guidelines on web-based platforms, including freelance projects with OpenTrain AI.',
  },
  {
    icon: ScanSearch,
    title: 'Checking AI output',
    description:
      'Regular review of AI-generated output for accuracy and quality, backed by a Generative AI certification from Moringa School (2026).',
  },
  {
    icon: ClipboardCheck,
    title: 'Brief-driven execution',
    description:
      'Following guidelines closely, applying reviewer feedback accurately and meeting task deadlines without close supervision.',
  },
  {
    icon: FileText,
    title: 'Documentation',
    description:
      'Clear records of what was changed and why, the same habit that produced audit-ready financial records in my hospital IT role.',
  },
];

const workflow = [
  { title: 'Read the brief', text: 'I go through the written brief and guidelines first and note anything unclear before starting.' },
  { title: 'Do the work', text: 'Edit, label or model to the specification, keeping every item in a batch consistent.' },
  { title: 'Check it', text: 'Review my own output against the guidelines line by line before it goes anywhere.' },
  { title: 'Apply feedback', text: 'Take reviewer notes, apply them accurately and record what changed.' },
];

const tools = [
  'Adobe Photoshop',
  'Blender',
  'AI data annotation platforms',
  'OpenTrain AI',
  'Generative AI tools',
  'Written guidelines and QA checklists',
];

const DigitalImaging = () => {
  const mailto = 'mailto:annelenku@gmail.com?subject=Digital%20Imaging%20Enquiry';

  return (
    <section
      id="imaging"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5">
            Digital Imaging
          </h2>
          <p className="text-lg text-slate-300 leading-relaxed mb-4">
            I edit images, build in 3D and annotate data for AI projects, working
            from detailed written briefs. My strength is careful, consistent
            output: I follow the guidelines, check my own work and apply
            feedback accurately.
          </p>
          <p className="text-slate-400 leading-relaxed">
            I work with Adobe Photoshop and Blender at a working level, and I
            come from a software background, so I am comfortable with web-based
            tools, structured guidelines and repeatable processes.
          </p>
        </div>

        {/* Capabilities */}
        <h3 className="text-2xl font-bold text-white mb-6">What I do</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {capabilities.map(({ icon: Icon, title, description }) => (
            <div key={title} className="p-6 rounded-xl bg-slate-900/50 border border-slate-800">
              <Icon className="text-white mb-4" size={26} />
              <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
              <p className="text-slate-400 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        {/* Work samples */}
        <h3 className="text-2xl font-bold text-white mb-6">Work samples</h3>
        {samples.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {samples.map((s) => (
              <figure
                key={s.title}
                className="rounded-xl bg-slate-900/50 border border-slate-800 overflow-hidden"
              >
                {s.before && s.after ? (
                  <div className="grid grid-cols-2">
                    <div className="relative">
                      <img src={s.before} alt={`${s.title}, before`} loading="lazy" className="w-full h-56 object-cover" />
                      <span className="absolute bottom-2 left-2 text-xs bg-slate-950/80 text-white px-2 py-1 rounded">Before</span>
                    </div>
                    <div className="relative">
                      <img src={s.after} alt={`${s.title}, after`} loading="lazy" className="w-full h-56 object-cover" />
                      <span className="absolute bottom-2 left-2 text-xs bg-slate-950/80 text-white px-2 py-1 rounded">After</span>
                    </div>
                  </div>
                ) : (
                  <img src={s.image || s.after} alt={s.title} loading="lazy" className="w-full h-56 object-cover" />
                )}
                <figcaption className="p-5">
                  <p className="text-sm text-slate-400 mb-1">{s.category}</p>
                  <h4 className="text-lg font-bold text-white mb-2">{s.title}</h4>
                  {s.brief && (
                    <p className="text-slate-300 text-sm mb-2">
                      <span className="font-semibold text-white">Brief: </span>
                      {s.brief}
                    </p>
                  )}
                  {s.approach && (
                    <p className="text-slate-400 text-sm">
                      <span className="font-semibold text-slate-200">Approach: </span>
                      {s.approach}
                    </p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 mb-16 max-w-3xl">
            <p className="text-slate-300 leading-relaxed">
              Selected Photoshop edits, Blender work and annotation examples are
              available on request. Email me and I will send samples that match
              the kind of work you need.
            </p>
          </div>
        )}

        {/* Workflow + tools */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-3">
            <h3 className="text-2xl font-bold text-white mb-6">How I work</h3>
            <ol className="space-y-5">
              {workflow.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex-shrink-0 w-9 h-9 rounded-full bg-white text-slate-950 font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <h4 className="text-lg font-bold text-white">{step.title}</h4>
                    <p className="text-slate-400">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-6">Tools</h3>
            <div className="flex flex-wrap gap-2">
              {tools.map((t) => (
                <span
                  key={t}
                  className="px-3.5 py-2 rounded-lg text-sm font-semibold bg-white/10 text-white border border-white/30"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Availability + CTA */}
        <div className="p-6 md:p-8 rounded-xl bg-slate-900/50 border border-slate-800">
          <h3 className="text-2xl font-bold text-white mb-3">Availability</h3>
          <p className="text-slate-300 leading-relaxed mb-6 max-w-3xl">
            Remote, 8am to 12pm EST (4pm to 8pm East Africa Time). I speak Maa,
            Swahili and English natively, plus conversational Spanish.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={mailto}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-200 text-slate-950 rounded-lg font-semibold transition"
            >
              <Mail size={18} />
              Request samples
            </a>
            <a
              href="/Anne_Leina_Lenku_CV_Digital_Imaging.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white text-white hover:bg-white/10 rounded-lg font-semibold transition"
            >
              <Download size={18} />
              Digital Imaging CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalImaging;