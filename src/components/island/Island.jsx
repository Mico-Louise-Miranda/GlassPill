import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const springTransition = {
    type: "spring",
    stiffness: 360,
    damping: 30,
};

export default function Island() {
    const [expanded, setExpanded] = useState(false);

    return (
    <motion.section
    layout
    transition={springTransition}
    className="w-full max-w-[420px] overflow-hidden rounded-[30px] border border-white/10 bg-[#111216] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.55)] ">
    <motion.button layout
    type="button" onClick={() => setExpanded((current) => !current)}
    whileTap={{ scale: 0.98 }}
    aria-expanded={expanded}
    className=" flex w-full items-center justify-between gap-4 rounded-full px-3 py-2 text-left transition-colors hover:bg-white/[0.04]">

<div className="flex items-center gap-3">
<div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.08]">
<span className="h-2 w-2 rounded-full bg-emerald-400" />

</div>
<div>
<p className="text-sm font-semibold tracking-wide">GlassPill</p>
<p className="text-[11px] text-zinc-500">
Desktop companion
</p>
</div>
</div>


<span className="pr-2 text-xs text-zinc-500">
{expanded ? "-" : "+"}
</span>
</motion.button>

<AnimatePresence intiial={false}>
{expanded && (
<motion.div key="expanded-content" inital={{ opacity: 0, height: 0, y: -8 }}
animate={{ opacity: 1, height: "auto", y: 0 }}
exit={{ opacity: 0, height: 0, y: -8 }}
transition={{ duration: 0.22, ease: "easeInOut" }}
className="overflow-hidden"> 
                        <div className="mt-2 border-t border-white/[0.08] px-3 pb-3 pt-4">
                            <div className="mb-4">
                                <p className="text-sm font-medium text-white">Your desktop, at a glance.</p>
                           <p className="mt-1 text-xs text-zinc-500">
                                    A little more information, right when you need it.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                <div className="rounded-2xl bg-white/[0.045] p-3">
                                    <p className="text-[10px] font-semibold tracking-widest text-zinc-500">MEDIA</p>
                                    <p className="mt-2 text-sm font-medium">Coming soon</p>
                                </div>

                                <div className="rounded-2xl bg-white/[0.045] p-3">
                                    <p className="text-[10px] font-semibold tracking-widest text-zinc-500"> SYSTEM</p> 
                                     <p className="mt-2 text-sm font-medium">Coming soon</p>
                                </div>

                            </div>
                        </div>

</motion.div>

)}
</AnimatePresence>
</motion.section>

    );
}



