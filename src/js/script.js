const { useRef, useEffect } = React;

gsap.registerPlugin(ScrollTrigger);

const ScrollHero = () => {
  const containerRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    // gsap.context handles cleanup automatically for React
    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray(".headline-letter");
      const stats = gsap.utils.toArray(".stat");

      // Initial Setup
      gsap.set(".progress-thumb", { yPercent: -50 });
      gsap.set(".progress-fill", { width: "0%" });
      gsap.set(stats, { y: 20 });

      // Infinite pulse effect for the progress thumb
      gsap.to(".progress-thumb", {
        boxShadow: "0 0 15px 4px rgba(56, 189, 248, 0.6)",
        scale: 1.3,
        repeat: -1,
        yoyo: true,
        duration: 0.8,
        ease: "power1.inOut"
      });

      // Create a timeline for scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=150%",
          scrub: 0.5,
          pin: true,
        }
      });

      tl.to(".progress-thumb", {
        x: () => progressBarRef.current ? progressBarRef.current.clientWidth : 0,
        ease: "none",
        duration: 1
      }, 0);

      // Create the filling effect
      tl.to(".progress-fill", {
        width: "100%",
        ease: "none",
        duration: 1
      }, 0);

      // Stagger Letter Glow Effect
      tl.to(letters, {
        color: "#38bdf8",
        textShadow: "0px 0px 7px rgba(56, 189, 248, 0.9)",
        ease: "none",
        duration: 0.1,
        stagger: {
          amount: 0.9
        }
      }, 0);

      // Show Stats One by One
      tl.to(stats, {
        opacity: 1,
        y: 0,
        stagger: 0.15,
        ease: "power2.out",
        duration: 0.3
      }, 0.25);

    }, containerRef); 

    // Cleanup function, It remove all ScrollTriggers/animations on unmount
    return () => ctx.revert();
  }, []);

  const headlineText = "WELCOME ITZFIZZ";

  return (
    <main ref={containerRef} className="h-[150vh]">
      <section className="hero relative flex items-center justify-center bg-black text-center h-screen">
        <div>
          <div className="headline text-8xl font-extrabold text-gray-900/50 mb-7 flex gap-8" aria-label="Welcome ItzFizz">
            {/* Dynamically creating span for letters */}
            {headlineText.split('').map((char, index) => (
              <span key={index} className="headline-letter" aria-hidden="true">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>

          <div ref={progressBarRef} className="progress-bar relative">
            <div className="progress-track absolute w-full h-[2px] bg-gray-900"></div>
            <div className="progress-fill absolute w-0 h-[2px] bg-sky-400"></div>
            <div className="progress-thumb absolute rounded-full w-4 h-4 bg-cyan-50"></div>
          </div>
        </div>

        <div className="stats absolute w-full h-full">
          <div className="stats-wrapper relative w-full h-full">
            <div className="stat absolute opacity-0 top-[15%] left-[5%] md:left-[10%] bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl max-w-[200px] md:max-w-[240px] shadow-2xl pointer-events-auto">
              <h2 className="stat-data text-4xl md:text-5xl font-black mb-2 text-[#00e5ff]">44%</h2>
              <p className="stat-description text-xs md:text-sm font-medium uppercase tracking-wider text-gray-300">
                System Efficiency Boost
              </p>
            </div>

            <div className="stat absolute opacity-0 bottom-[15%] left-[10%] md:left-[25%] bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl max-w-[200px] md:max-w-[240px] shadow-2xl pointer-events-auto">
              <h2 className="stat-data text-4xl md:text-5xl font-black mb-2 text-[#794ef8]">27%</h2>
              <p className="stat-description text-xs md:text-sm font-medium uppercase tracking-wider text-gray-300">
                Throughput Increase
              </p>
            </div>

            <div className="stat absolute opacity-0 top-[20%] right-[10%] md:right-[25%] bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl max-w-[200px] md:max-w-[240px] shadow-2xl pointer-events-auto">
              <h2 className="stat-data text-4xl md:text-5xl font-black mb-2 text-[#ff3769]">40%</h2>
              <p className="stat-description text-xs md:text-sm font-medium uppercase tracking-wider text-gray-300">
                Resource Optimization
              </p>
            </div>
            
            <div className="stat absolute opacity-0 bottom-[20%] right-[5%] md:right-[10%] bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl max-w-[200px] md:max-w-[240px] shadow-2xl pointer-events-auto">
              <h2 className="stat-data text-4xl md:text-5xl font-black mb-2 text-[#1be52c]">23%</h2>
              <p className="stat-description text-xs md:text-sm font-medium uppercase tracking-wider text-gray-300">
                Latency Reduction
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};


// Render component in the DOM
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ScrollHero />);