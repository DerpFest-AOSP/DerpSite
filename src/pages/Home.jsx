import { Link } from 'react-router-dom'
import { getSortedPosts } from '../data/blog'

const featureGroups = [
   {
      title: 'Status bar',
      features: [
         {
            title: 'Accent Status Bar',
            subtitle: 'Material You, actually shipped',
            description: 'Google teased it in their Material You mock-ups; we made it real. Flip the toggle and let system accents flow right into your status bar chrome.',
            image: './img/5226475742240116596.jpg',
            imageAlt: 'DerpFest accent colored status bar toggle',
            imageFit: 'contain',
         },
         {
            title: 'Status Bar Clock Background',
            subtitle: 'Clock chip styles',
            description: 'Choose status bar clock background chip styles from a dedicated picker. Forward ported from Rising OS source with improved colors and settings preferences.',
            image: './img/5233574769129625083.jpg',
            imageAlt: 'DerpFest status bar clock background chip style picker',
         },
         {
            title: 'Accord × DynamicBar',
            subtitle: 'Apple Music vibes, in your status bar',
            description: (
               <>
                  DerpFest ships{' '}
                  <a href="https://github.com/FoedusProgramme/Accord" target="_blank" rel="noopener noreferrer" className="colored-a">Accord</a>
                  , a stunning local music player inspired by Apple Music, built by our friends at FoedusProgramme. Paired with DynamicBar — an expandable status bar chip ported from{' '}
                  <a href="https://github.com/AxionAOSP" target="_blank" rel="noopener noreferrer" className="colored-a">AxionOS</a>
                  {' '}— we brought Accord’s cinematic backdrop blur, player design, and seekbar eye candy animation into the expanded media card.
               </>
            ),
            image: './img/5467370364699613033.jpg',
            imageAlt: 'DerpFest Accord music player with DynamicBar expanded media card',
            footer: 'Accord by FoedusProgramme · DynamicBar by AxionOS',
         },
         {
            title: 'Edge Light Live Preview',
            subtitle: 'See notifications glow before you apply',
            description: 'We built a live preview for edge light notifications — tune pulse count, bar width, and color mode on a device mockup and watch the effect update in real time as you customize it.',
            image: './img/5282839792066436781.jpg',
            imageAlt: 'DerpFest edge light notification live preview in settings',
         },
      ],
   },
   {
      title: 'Quick settings',
      features: [
         {
            title: 'QS Layout Studio',
            subtitle: 'Quick Settings, your way',
            description: 'Define exact rows and columns for portrait and landscape quick settings. Our layout tools keep your toggles structured no matter how you hold the device.',
            image: './img/5226475742240116575.jpg',
            imageAlt: 'DerpFest quick settings layout customizations',
         },
         {
            title: 'Gradient QS Tiles',
            subtitle: 'Dynamic color theming',
            description: 'Blend dual-tone gradients across quick settings tiles and the brightness slider for a unified look.',
            image: './img/5226475742240116573.jpg',
            imageAlt: 'DerpFest gradient quick settings tiles',
         },
         {
            title: 'Gradient Volume Slider',
            subtitle: 'Volume controls, gradient tinted',
            description: 'Volume slider styled with gradient tint for a cohesive Material You look. One of the features we shipped for the Android community.',
            image: './img/5190896052771427113.jpg',
            imageAlt: 'DerpFest volume slider in gradient tinted style',
         },
      ],
   },
   {
      title: 'Home screen',
      features: [
         {
            title: 'Pixel Launcher Hotseat',
            subtitle: 'Android 16 QPR1 search style',
            description: 'We ported the closed-source Android 16 QPR1 Pixel Launcher hotseat search bar look into our open implementation.',
            image: './img/5226475742240116599.jpg',
            imageAlt: 'DerpFest Pixel Launcher hotseat styles',
            imageFit: 'contain',
         },
         {
            title: 'Caddy',
            subtitle: 'App drawer grouping',
            description: 'Group applications in the app drawer. Ported from Lawnchair launcher into DerpFest launcher, based on AOSP Launcher3.',
            image: './img/5467634951864913145.jpg',
            imageAlt: 'DerpFest Caddy app drawer grouping',
         },
      ],
   },
   {
      title: 'Gaming',
      features: [
         {
            title: 'Game Space',
            subtitle: 'Performance & focus controls',
            description: 'Curated by DerpFest for gamers: tweak GPU profiles, silence distractions, and surface critical stats without leaving your match.',
            image: './img/5226475742240116555.jpg',
            imageAlt: 'DerpFest Game Space dashboard',
         },
      ],
   },
];

const philosophyCards = [
   {
      title: 'Original by Design',
      description:
         'DerpFest is not a patchwork of borrowed features. We prototype, build, and ship a lot of what lands in our builds ourselves — unique tools and ideas that come from our team, not an endless mix of other projects.',
   },
   {
      title: 'Clean & Considered',
      description:
         'Additions are planned before they ship. New work is shaped with feedback from our maintainers along the way, so what you get feels polished and intentional — not thrown together.',
   },
   {
      title: 'Studied, Then Rebuilt',
      description:
         'When we want Pixel-like behavior or OEM polish, we study how Google, Samsung, and others implement it — then write our own implementation on top of AOSP. Inspired by the best, written entirely in our tree.',
   },
   {
      title: 'Pixel Fidelity',
      description:
         'We follow Pixel stock design language and Google\'s Material Design 3 expressive guidelines across settings, launcher, and system UI — so DerpFest feels native, cohesive, and unmistakably Google-aligned.',
   },
];

const Home = () => {
   const latestPost = getSortedPosts()[0]

   return (
      <div className="df-page">
         <header className="max-w-3xl pt-6 pb-16 md:pt-10 md:pb-20">
            {latestPost && (
               <Link
                  to={`/blog/${latestPost.slug}`}
                  className="text-sm text-[#33bbff] hover:text-[#8fd8ff] hover:underline"
               >
                  Latest: {latestPost.title}
               </Link>
            )}
            <h1 className="mt-5 text-5xl md:text-7xl font-bold tracking-tight text-white">
               DerpFest
            </h1>
            <p className="mt-6 text-lg md:text-xl leading-relaxed text-[#a8b3bf]">
               Combining newest security patches, original features and wide device support, DerpFest is a product created to make your life easier and breathe some fresh air into the Android Custom ROM scene.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
               <Link to="/devices" className="df-btn df-btn-primary">Download Now</Link>
               <Link to="/screenshots" className="df-btn df-btn-ghost">View Screenshots</Link>
            </div>
         </header>

         <section className="pb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white">How we build DerpFest</h2>
            <p className="mt-3 max-w-2xl text-lg text-[#a8b3bf]">
               Original ideas, thoughtful execution, stock design done right.
            </p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 border-t border-white/10">
               {philosophyCards.map((card, index) => (
                  <div
                     key={card.title}
                     className={`border-b border-white/10 py-8 ${index % 2 === 0 ? 'md:pr-10' : 'md:border-l md:pl-10'}`}
                  >
                     <h3 className="text-xl font-semibold text-white">{card.title}</h3>
                     <p className="mt-3 leading-relaxed text-[#c5ced6]">{card.description}</p>
                  </div>
               ))}
            </div>
         </section>

         <section>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Features we shipped for the Android community</h2>
            <p className="mt-3 max-w-2xl text-lg text-[#a8b3bf]">
               These innovations come straight from the DerpFest team. Here’s what sets our build apart.
            </p>
            <div className="mt-12 flex flex-col gap-16">
               {featureGroups.map((group) => (
                  <div key={group.title}>
                     <h3 className="text-sm font-medium text-[#8b98a5]">{group.title}</h3>
                     <div className="mt-6 border-t border-white/10">
                        {group.features.map((feature) => (
                           <article
                              key={feature.title}
                              className={`grid grid-cols-1 gap-6 border-b border-white/10 py-10 items-center ${
                                 feature.imageFit === 'contain' ? 'md:grid-cols-2' : 'md:grid-cols-[220px_1fr]'
                              }`}
                           >
                              <img
                                 src={feature.image}
                                 alt={feature.imageAlt ?? feature.title}
                                 className={`w-full rounded-lg border border-white/10 bg-[#0c0f12] ${
                                    feature.imageFit === 'contain' ? 'object-contain max-h-80 p-4' : 'h-auto'
                                 }`}
                                 draggable="false"
                              />
                              <div>
                                 <h4 className="text-xl font-semibold text-white">{feature.title}</h4>
                                 <p className="mt-1 text-sm text-[#8b98a5]">{feature.subtitle}</p>
                                 <p className="mt-3 leading-relaxed text-[#c5ced6] max-w-2xl">{feature.description}</p>
                                 {feature.footer && (
                                    <p className="mt-4 text-sm text-white/45">{feature.footer}</p>
                                 )}
                              </div>
                           </article>
                        ))}
                     </div>
                  </div>
               ))}
            </div>
         </section>
      </div>
   );
};

export default Home;
