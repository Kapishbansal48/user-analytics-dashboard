import { useState } from 'react';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value,
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        alert('Contact form UI is working! Backend submission will be added later.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <section className="bg-slate-950 px-6 py-24 text-center text-white">
                <p className="font-semibold uppercase tracking-widest text-blue-400">Contact Us</p>
                <h1 className="mt-5 text-5xl font-bold">Let's Start a Conversation</h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                    Have an idea or project in mind? Tell us about it.
                    We'd love to hear from you.
                </p>
            </section>

            <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-5">
                {/* Contact information */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-bold text-slate-900">Get in touch</h2>
                    <p className="mt-4 leading-7 text-slate-500">
                        Send us a message using the form, and we'll be ready
                        to discuss your requirements.
                    </p>

                    <div className="mt-10 space-y-6">
                        <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
                            <span className="text-2xl">📧</span>
                            <div>
                                <h3 className="font-bold text-slate-900">Email</h3>
                                <p className="mt-1 text-sm text-slate-500">Contact us through your business email.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
                            <span className="text-2xl">📍</span>
                            <div>
                                <h3 className="font-bold text-slate-900">Location</h3>
                                <p className="mt-1 text-sm text-slate-500">Connect with our team for location details.</p>
                            </div>
                        </div>

                        <div className="flex gap-4 rounded-xl bg-white p-5 shadow-sm">
                            <span className="text-2xl">💬</span>
                            <div>
                                <h3 className="font-bold text-slate-900">Let's Talk</h3>
                                <p className="mt-1 text-sm text-slate-500">Share your ideas and project requirements.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact form */}
                <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm lg:col-span-3 sm:p-10">
                    <h2 className="text-2xl font-bold text-slate-900">Send us a message</h2>
                    <p className="mt-2 text-sm text-slate-500">All fields are required.</p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <div className="grid gap-6 sm:grid-cols-2">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">Your Name</label>
                                <input
                                    required
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">Subject</label>
                            <input
                                required
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="How can we help?"
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
                            <textarea
                                required
                                rows="5"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us about your project..."
                                className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-500"
                        >
                            Send Message →
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default Contact;
