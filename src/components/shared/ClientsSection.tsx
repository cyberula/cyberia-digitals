const clientLogos = [
  "/assets/910508150.png",
  "/assets/904288683.png",
  "/assets/3243768853.png",
  "/assets/267958844.png",
  "/assets/3026965062.png",
  "/assets/856809828.png",
  "/assets/2168370802.png",
  "/assets/3754270571.png",
  "/assets/3981018879.png",
  "/assets/3711881793.png",
  "/assets/eva.png",
  "/assets/erikalust.png",
  "/assets/infobae.png",
  "/assets/agitacion.png",
];

export function ClientsSection() {
  return (
    <section
      aria-label="Nuestros clientes"
      className="w-full overflow-hidden border-t border-b border-cyberia-orange/20 bg-black/60 py-3 md:py-10"
    >
      <div className="marquee-mask">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="flex items-center" aria-hidden={dup === 1} key={dup}>
              {clientLogos.map((src) => (
                <div
                  className="flex items-center justify-center px-3 md:px-6"
                  key={`${dup}-${src}`}
                >
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-11 md:h-14 w-auto object-contain opacity-70 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
