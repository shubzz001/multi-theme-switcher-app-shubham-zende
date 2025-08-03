const Contact = () => {
    return (
        <div className="px-4 pt-24 pb-10 max-w-2xl mx-auto space-y-6">
            <h1 className="text-4xl font-bold text-center">Contact Us</h1>

            <p className="text-lg text-center">
                We'd love to hear from you! Feel free to reach out via the form or the information below.
            </p>

            <form className="space-y-4 bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow-lg text-gray-800 dark:text-gray-100">

                <div>
                    <label className="block mb-1 font-semibold" htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-black dark:text-white"
                        placeholder="Your name"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-semibold" htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-black dark:text-white"
                        placeholder="you@example.com"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-semibold" htmlFor="message">Message</label>
                    <textarea
                        id="message"
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-black dark:text-white"
                        placeholder="Write your message here..."
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition"
                >
                    Send Message
                </button>
            </form>

            <div className="text-center text-sm text-gray-600 dark:text-gray-400">
                Or email us directly at <a href="mailto:info@example.com" className="underline">shubhamzende1311@gmail.com</a>
            </div>
        </div>
    );
};

export default Contact;
