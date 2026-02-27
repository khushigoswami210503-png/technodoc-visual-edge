/**
 * FolderHover — Premium 3D folder hover component (from Uiverse.io by Cobp)
 * Adapted for the TechnoDoc site using Tailwind utility classes.
 */
const FolderHover = ({ label = "Our Services" }: { label?: string }) => {
    return (
        <section className="relative group flex flex-col items-center justify-center w-full h-full select-none">
            {/* 3D Folder */}
            <div className="file relative w-60 h-40 cursor-pointer origin-bottom [perspective:1500px] z-50">

                {/* Back panel — amber folder body */}
                <div
                    className="work-5 w-full h-full origin-top rounded-2xl rounded-tl-none transition-all ease duration-300 relative"
                    style={{
                        background: 'hsl(205 100% 42%)',
                        boxShadow: '0 0 0 rgba(0,0,0,0)',
                        transition: 'box-shadow 0.3s ease',
                    }}
                >
                    {/* Tab top-left */}
                    <div
                        className="absolute bottom-[100%] left-0 w-20 h-4 rounded-t-2xl"
                        style={{ background: 'hsl(205 100% 42%)' }}
                    />
                    {/* Tab connector notch */}
                    <div
                        className="absolute -top-[15px] left-[75.5px] w-4 h-4"
                        style={{
                            background: 'hsl(205 100% 42%)',
                            clipPath: 'polygon(0 35%, 0% 100%, 50% 100%)',
                        }}
                    />
                </div>

                {/* Inner stacked pages */}
                <div
                    className="work-4 absolute inset-1 rounded-2xl transition-all ease duration-300 origin-bottom group-hover:[transform:rotateX(-20deg)]"
                    style={{ background: 'hsl(205 100% 80% / 0.35)' }}
                />
                <div
                    className="work-3 absolute inset-1 rounded-2xl transition-all ease duration-300 origin-bottom group-hover:[transform:rotateX(-30deg)]"
                    style={{ background: 'hsl(205 100% 85% / 0.45)' }}
                />
                <div
                    className="work-2 absolute inset-1 rounded-2xl transition-all ease duration-300 origin-bottom group-hover:[transform:rotateX(-38deg)]"
                    style={{ background: 'hsl(205 100% 90% / 0.55)' }}
                />

                {/* Front flap */}
                <div
                    className="work-1 absolute bottom-0 w-full h-[156px] rounded-2xl rounded-tr-none transition-all ease duration-300 origin-bottom flex items-end group-hover:[transform:rotateX(-46deg)_translateY(1px)]"
                    style={{
                        background: 'linear-gradient(to top, hsl(195 100% 50%), hsl(205 100% 62%))',
                    }}
                >
                    {/* Right tab */}
                    <div
                        className="absolute bottom-[100%] right-0 w-[146px] h-[16px] rounded-t-2xl"
                        style={{ background: 'hsl(205 100% 62%)' }}
                    />
                    {/* Right tab notch */}
                    <div
                        className="absolute -top-[10px] right-[142px] w-3 h-3"
                        style={{
                            background: 'hsl(205 100% 62%)',
                            clipPath: 'polygon(100% 14%, 50% 100%, 100% 100%)',
                        }}
                    />

                    {/* Folder label */}
                    <p className="w-full text-center text-white/80 text-xs font-mono uppercase tracking-widest pb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {label}
                    </p>
                </div>
            </div>

            {/* Hint text below */}
            <p className="text-sm pt-5 text-muted-foreground/40 font-mono tracking-widest uppercase group-hover:text-accent/60 transition-colors duration-300">
                Hover to open
            </p>
        </section>
    );
};

export default FolderHover;
