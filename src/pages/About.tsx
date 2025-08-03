const About = () => {
    return (
        <div className="px-4 pt-24 pb-10 max-w-4xl mx-auto space-y-6">
            <h1 className="text-4xl font-bold text-center">About Us</h1>

            <p className="text-lg leading-relaxed text-justify">
                Welcome to our multi-theme React app! This project demonstrates the power of theme switching in modern web development.
                Each theme has a unique layout, font, and color system tailored to specific user preferences — whether minimal, professional, or playful.
            </p>

            <p className="text-lg leading-relaxed text-justify">
                This application was built using React, TypeScript, Tailwind CSS, and Context API. It also demonstrates real-world API consumption using
                <a href="https://fakestoreapi.com" className="underline ml-1 text-indigo-600 dark:text-indigo-300" target="_blank" rel="noreferrer">
                    fakestoreapi.com
                </a>.
            </p>

            <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-2 text-gray-800 dark:text-gray-100">

                <h2 className="text-2xl font-semibold">Tech Stack:</h2>
                <ul className="list-disc pl-5">
                    <li>React + TypeScript</li>
                    <li>Tailwind CSS</li>
                    <li>React Router</li>
                    <li>Context API</li>
                    <li>FakeStore API integration</li>
                </ul>
            </div>
        </div>
    );
};

export default About;
