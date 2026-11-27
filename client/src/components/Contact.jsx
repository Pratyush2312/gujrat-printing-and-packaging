import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  const phone = "918240155462";
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like to enquire about your perfume bottle catalogue.",
  );

  return (
    <section
      id="contact"
      className="bg-[#B5121B] px-6 py-20 text-white md:px-12 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.15em] text-white/70">
              Contact Us
            </span>

            <h2 className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-6xl">
              Looking for bottles
              <br />
              in bulk?
            </h2>

            <p className="mt-7 max-w-md text-[15px] leading-8 text-white/80">
              Get in touch with us for product availability, specifications, and
              wholesale enquiries. Our team will help you find suitable
              packaging options for your requirements.
            </p>

            <a
              href={`https://wa.me/${phone}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-5 bg-white px-7 py-4 text-sm font-semibold text-[#B5121B] transition-colors hover:bg-[#F2F2F2]">
              Enquire on WhatsApp
              <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="flex flex-col justify-center">
            <div className="border-t border-white/30 py-7">
              <div className="flex items-start gap-5">
                <Phone size={19} className="mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">
                    Phone
                  </p>
                  <a
                    href={`tel:+${phone}`}
                    className="mt-2 block text-lg font-medium">
                    +91 82401 55462
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/30 py-7">
              <div className="flex items-start gap-5">
                <Mail size={19} className="mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">
                    Email
                  </p>
                  <a
                    href="mailto:mitesh@gujratading.com"
                    className="mt-2 block break-all text-lg font-medium">
                    rounakp0751@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="border-y border-white/30 py-7">
              <div className="flex items-start gap-5">
                <MapPin size={19} className="mt-1 shrink-0" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/60">
                    Address
                  </p>
                  <p className="mt-2 max-w-sm text-lg leading-7">
                    7 No. Ezra Street, Bottle Galli, LaL Bazar, Kolkata – 700001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t border-white/30 pt-7 text-xs text-white/70 md:flex-row">
          <span>© {new Date().getFullYear()} Gujrat Printing and Packaging</span>
          <span>The Bottle Experts</span>
        </div>
      </div>
    </section>
  );
};

export default Contact;
