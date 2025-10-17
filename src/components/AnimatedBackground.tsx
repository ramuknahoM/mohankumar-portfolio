export const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient mesh */}
      <div 
        className="absolute inset-0" 
        style={{ background: 'var(--gradient-mesh)' }}
      />
      
      {/* Animated gradient orbs */}
      <div className="absolute top-0 left-0 w-full h-full">
        {/* Primary orb */}
        <div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-30 animate-orb-1"
          style={{ background: 'radial-gradient(circle, hsl(280 90% 65% / 0.6) 0%, transparent 70%)' }}
        />
        
        {/* Accent orb */}
        <div 
          className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-25 animate-orb-2"
          style={{ background: 'radial-gradient(circle, hsl(165 95% 50% / 0.6) 0%, transparent 70%)' }}
        />
        
        {/* Secondary orb */}
        <div 
          className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full blur-3xl opacity-20 animate-orb-3"
          style={{ background: 'radial-gradient(circle, hsl(260 95% 60% / 0.6) 0%, transparent 70%)' }}
        />
      </div>
      
      {/* Subtle grain texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015]"
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' /%3E%3C/svg%3E")',
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}
      />
    </div>
  );
};
