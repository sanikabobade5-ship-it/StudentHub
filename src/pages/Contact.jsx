import { useState } from "react";
import { Link } from "react-router-dom";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        alert(
            `Thank you, ${form.name}! Your message has been submitted successfully. 🎉`
        );

        setForm({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <div className="contact-page">

            {/* HEADER */}
            <section className="contact-hero">

                <div>
                    <p className="contact-small-title">
                        GET IN TOUCH
                    </p>

                    <h1>
                        Let's <span>Connect</span> 🤝
                    </h1>

                    <p>
                        Have a question, suggestion or need help with
                        CampusConnect? We'd love to hear from you.
                    </p>
                </div>

                <Link
                    to="/dashboard"
                    className="contact-back-btn"
                >
                    ← Back to Dashboard
                </Link>

            </section>


            {/* CONTACT CONTENT */}
            <section className="contact-content">

                {/* CONTACT INFO */}
                <div className="contact-info">

                    <p className="contact-section-label">
                        CONTACT INFORMATION
                    </p>

                    <h2>
                        We're here to help.
                    </h2>

                    <p className="contact-description">
                        Reach out to us for questions, feedback or
                        suggestions related to your CampusConnect
                        experience.
                    </p>


                    <div className="contact-info-card">

                        <div className="contact-info-icon">
                            📧
                        </div>

                        <div>
                            <span>Email</span>
                            <a href="mailto:campusconnect@gmail.com">
                                sanikabobade5@gmail.com
                            </a>
                        </div>

                    </div>


                    <div className="contact-info-card">

                        <div className="contact-info-icon">
                            📱
                        </div>

                        <div>
                            <span>Phone</span>
                            <a href="tel:+919527789842">
                                +91 9527789842
                            </a>
                        </div>

                    </div>


                    <div className="contact-info-card">

                        <div className="contact-info-icon">
                            💬
                        </div>

                        <div>
                            <span>WhatsApp</span>
                            <a
                                href="https://wa.me/919527789842"
                                target="_blank"
                                rel="noreferrer"
                            >
                                Chat with us
                            </a>
                        </div>

                    </div>


                    <div className="contact-info-card">

                        <div className="contact-info-icon">
                            📍
                        </div>

                        <div>
                            <span>Location</span>
                            <p>
                                Maharashtra, India
                            </p>
                        </div>

                    </div>

                </div>


                {/* CONTACT FORM */}
                <div className="contact-form-card">

                    <div className="contact-form-heading">

                        <p>
                            SEND A MESSAGE
                        </p>

                        <h2>
                            How can we help?
                        </h2>

                    </div>


                    <form onSubmit={handleSubmit}>

                        <div className="contact-form-grid">

                            <div className="contact-field">

                                <label>
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                />

                            </div>


                            <div className="contact-field">

                                <label>
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                />

                            </div>

                        </div>


                        <div className="contact-field">

                            <label>
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="What is this about?"
                                required
                            />

                        </div>


                        <div className="contact-field">

                            <label>
                                Message
                            </label>

                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Write your message..."
                                rows="6"
                                required
                            />

                        </div>


                        <button
                            type="submit"
                            className="contact-submit-btn"
                        >
                            Send Message 🚀
                        </button>

                    </form>

                </div>

            </section>


            {/* FAQ STYLE MESSAGE */}
            <section className="contact-bottom-card">

                <div>
                    💡
                </div>

                <div>
                    <h3>
                        Have feedback?
                    </h3>

                    <p>
                        Your suggestions can help us make CampusConnect
                        better for students.
                    </p>
                </div>

            </section>


            <div className="contact-home-link">
                <Link to="/">
                    ← Back to Home
                </Link>
            </div>

        </div>
    );
}

export default Contact;