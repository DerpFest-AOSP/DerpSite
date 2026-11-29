const FAQ = () => {
   return (
      <div className="df-page df-page-narrow">
         <header className="mb-10">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">FAQ</h1>
            <p className="mt-3 text-lg text-[#a8b3bf]">Frequently asked questions</p>
         </header>

         <div className="space-y-3">
            <div className="collapse df-panel">
               <input type="checkbox" />
               <div className="collapse-title text-lg font-semibold text-white">
                  Why DerpFest includes GApps by default?
               </div>
               <div className="collapse-content text-[#c5ced6] leading-relaxed">
                  <div className="pt-1 pb-2">
                     <p className="mb-3">Built-in GApps is the cleanest way to install them to be honest.</p>
                     <p className="mb-3">You can even check for missing privapp permissions that way, and no way to mess up by the installer.</p>
                     <p>Without considering the fact that you get to skip a step during installation.</p>
                  </div>
               </div>
            </div>

            <div className="collapse df-panel">
               <input type="checkbox" />
               <div className="collapse-title text-lg font-semibold text-white">
                  Will there be a Non-GApps version?
               </div>
               <div className="collapse-content text-[#c5ced6] leading-relaxed">
                  <div className="pt-1 pb-2">
                     <p className="text-lg font-semibold text-white">No.</p>
                  </div>
               </div>
            </div>

            <div className="collapse df-panel">
               <input type="checkbox" />
               <div className="collapse-title text-lg font-semibold text-white">
                  How can I apply for official maintainership for my device?
               </div>
               <div className="collapse-content text-[#c5ced6] leading-relaxed">
                  <div className="pt-1 pb-2">
                     <p className="mb-3">
                        Contact us on our <a href="https://t.me/DerpFestAOSP" target="_blank" rel="noopener noreferrer" className="colored-a">Telegram</a> group.
                     </p>
                     <p>Our team will verify your device tree and other requirements and then, if they decide to, they will add you</p>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

export default FAQ;
