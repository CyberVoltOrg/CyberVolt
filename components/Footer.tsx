export default function Footer() {
    return (
        <footer className="py-8 border-t border-slate-100">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-slate-400 text-sm">
                <p>© {new Date().getFullYear()} Harsh. All rights reserved.</p>
                <div className="flex items-center gap-6 mt-4 md:mt-0">
                    <span>Designed & Engineered in 2026.</span>
                </div>
            </div>
        </footer>
    );
}
