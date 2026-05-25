import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import Button from "../components/Button";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "patelshivam1713@example.com",
    href: "mailto:patelshivam1713@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8866326162",
    href: "tel:+918866326162",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Gujarat, India",
    href: "#",
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);

    setSubmitStatus({
      type: null,
      message: "",
    });

    try {
      const serviceId =
        import.meta.env.VITE_EMAILJS_SERVICE_ID;

      const templateId =
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

      const publicKey =
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        publicKey
      );

      setSubmitStatus({
        type: "success",
        message:
          "Message sent successfully! I'll get back soon.",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (err) {
      console.error("EmailJS Error:", err);

      setSubmitStatus({
        type: "error",
        message:
          err.text || "Failed to send message.",
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">

        <div
          className="
          absolute top-1/4 left-1/4
          w-96 h-96
          bg-primary/5
          rounded-full
          blur-3xl
        "
        />

        <div
          className="
          absolute bottom-1/4 right-1/4
          w-64 h-64
          bg-highlight/5
          rounded-full
          blur-3xl
        "
        />

      </div>

      <div className="container mx-auto px-6 relative z-10">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="text-sm uppercase tracking-wider">
            Get In Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Let's build{" "}
            <span className="italic font-serif text-white">
              something amazing.
            </span>
          </h2>

          <p className="text-muted-foreground">
            Have an idea, project, or opportunity?
            Feel free to reach out.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

          {/* Form */}
          <div className="glass p-8 rounded-3xl">

            <form
              className="space-y-6"
              onSubmit={handleSubmit}
            >

              <input
                type="text"
                required
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    name: e.target.value,
                  })
                }
                className="
                  w-full px-4 py-3
                  rounded-xl
                  bg-surface
                "
              />

              <input
                type="email"
                required
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    email: e.target.value,
                  })
                }
                className="
                  w-full px-4 py-3
                  rounded-xl
                  bg-surface
                "
              />

              <textarea
                rows={5}
                required
                placeholder="Your Message..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    message: e.target.value,
                  })
                }
                className="
                  w-full px-4 py-3
                  rounded-xl
                  bg-surface
                  resize-none
                "
              />

              <Button
                type="submit"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>

            </form>

            {/* Success / Error Message */}

            {submitStatus.type && (
              <div
                className={`
                  mt-6 p-4 rounded-xl
                  flex items-center gap-3
                  ${
                    submitStatus.type === "success"
                      ? "bg-green-500/10 border border-green-500/30 text-green-400"
                      : "bg-red-500/10 border border-red-500/30 text-red-400"
                  }
                `}
              >

                {submitStatus.type === "success" ? (
                  <CheckCircle className="w-5 h-5 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" />
                )}

                <p className="text-sm font-medium">
                  {submitStatus.message}
                </p>

              </div>
            )}

          </div>

          {/* Contact Info */}

          <div className="space-y-6">

            <div className="glass rounded-3xl p-8">

              <h3 className="text-xl font-semibold mb-6">
                Contact Information
              </h3>

              <div className="space-y-4">

                {contactInfo.map((item, i) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={i}
                      href={item.href}
                      className="
                        flex items-center gap-4
                        p-4 rounded-xl
                        hover:bg-surface
                        transition-colors
                      "
                    >
                      <div
                        className="
                        w-12 h-12
                        rounded-xl
                        bg-primary/10
                        flex items-center justify-center
                      "
                      >
                        <Icon className="w-5 h-5 text-primary" />
                      </div>

                      <div>
                        <div className="text-sm text-muted-foreground">
                          {item.label}
                        </div>

                        <div className="font-medium">
                          {item.value}
                        </div>

                      </div>
                    </a>
                  );
                })}

              </div>
            </div>

            {/* Availability */}

            <div className="glass rounded-3xl p-8 border border-primary/30">

              <div className="flex items-center gap-3 mb-4">

                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />

                <span className="font-medium">
                  Currently Available
                </span>

              </div>

              <p className="text-sm text-muted-foreground">
                I'm currently open to new opportunities and
                exciting projects.
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;