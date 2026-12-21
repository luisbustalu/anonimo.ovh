const items = ["now", "projects", "about", "contact"];

export const NavigationBar = () => (
    <nav className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 py-7 font-mono text-sm">
        <a href="#top" className="font-bold text-yellow-300">
            luis@anonimo.ovh:~$
        </a>
        <div className="flex flex-wrap gap-x-7 gap-y-2">
            {items.map((item) => (
                <a key={item} href={`#${item}`} className="py-2.5 hover:text-yellow-300">
                    {item}
                </a>
            ))}
        </div>
    </nav>
);
