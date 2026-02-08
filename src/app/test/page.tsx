export default function Test() {
    return (
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 z-50 bg-black/80 shadow-sm p-2">
                <nav className="container mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between">
                        <div>
                            <h1 className="text-white">Header</h1>
                        </div>
                        <div>
                            <h1 className="text-white">Header</h1>
                        </div>
                    </div>
                </nav>
            </header>
            <main className="overflow-x-hidden grow">
                {Array.from({length: 10}).map((_, index) => (
                    <section key={index} className={`py-16 md:py-24 ${index % 2 === 1 ? 'bg-white' : 'bg-gray-200'}`}>
                        <div className="container mx-auto px-6">
                        </div>
                    </section>
                ))}
            </main>
            <footer className="bg-very-dark-blue p-2">
                <div className="container flex flex-col items-center sm:flex-row sm:justify-between">
                    <div>
                        <h1 className="text-white">Footer</h1>
                    </div>
                    <div>
                        <h1 className="text-white">Footer</h1>
                    </div>
                </div>
            </footer>
        </div>
    );
}