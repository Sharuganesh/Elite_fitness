import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, MessageCircle, Clock } from "lucide-react";
import { SectionWrap, SectionTitle } from "../SectionTitle";
import { SITE } from "../../lib/site";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", interest: "Membership Enquiry" });
  const [loading, setLoading] = useState(false);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please enter your name and phone");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/leads`, form);
      toast.success("Thanks! Our team will reach out shortly.");
      setForm({ name: "", email: "", phone: "", message: "", interest: "Membership Enquiry" });
    } catch (err) {
      toast.error("Something went wrong. Please try WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionWrap id="contact" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionTitle
          eyebrow="Get in touch"
          title="Visit. Train."
          accent="Transform."
          description="Drop your details — our team will call you back within a few hours. Or skip the wait and message us on WhatsApp."
        />

        <div className="mt-12 grid lg:grid-cols-12 gap-8">
          {/* Form */}
          <motion.form
            onSubmit={submit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            data-testid="contact-form"
            className="lg:col-span-7 rounded-3xl p-6 md:p-8 bg-[#141414] border border-[#D4AF37]/30"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-widest text-white/60">Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={setField("name")}
                  data-testid="contact-name"
                  className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-white/60">Phone *</label>
                <input
                  required
                  value={form.phone}
                  onChange={setField("phone")}
                  data-testid="contact-phone"
                  className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-white/60">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={setField("email")}
                  data-testid="contact-email"
                  className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-white/60">I'm interested in</label>
                <select
                  value={form.interest}
                  onChange={setField("interest")}
                  data-testid="contact-interest"
                  className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
                >
                  <option>Membership Enquiry</option>
                  <option>Personal Training</option>
                  <option>Group Classes</option>
                  <option>Diet & Nutrition</option>
                  <option>Free Trial</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest text-white/60">Message</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={setField("message")}
                  data-testid="contact-message"
                  className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors resize-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                disabled={loading}
                data-testid="contact-submit"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-xs hover:bg-[#F3CB47] gold-glow transition-all disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Enquiry"} <Send className="w-4 h-4" />
              </button>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noreferrer"
                data-testid="contact-whatsapp"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#D4AF37]/50 text-[#D4AF37] font-semibold uppercase tracking-widest text-xs hover:bg-[#D4AF37]/10 transition-all"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </motion.form>

          {/* Info + Map */}
          <div className="lg:col-span-5 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl p-6 bg-[#141414] border border-white/5"
            >
              <a href={SITE.phoneHref} className="flex items-start gap-4 group" data-testid="info-call">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 grid place-items-center"><Phone className="w-5 h-5 text-[#D4AF37]" /></div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Call us</div>
                  <div className="font-display text-xl text-white group-hover:text-[#D4AF37] transition-colors">{SITE.phone}</div>
                </div>
              </a>
              <div className="my-5 border-t border-white/5" />
              <a href={SITE.emailHref} className="flex items-start gap-4 group" data-testid="info-email">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 grid place-items-center"><Mail className="w-5 h-5 text-[#D4AF37]" /></div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Email</div>
                  <div className="text-white text-sm group-hover:text-[#D4AF37] transition-colors break-all">{SITE.email}</div>
                </div>
              </a>
              <div className="my-5 border-t border-white/5" />
              <a href={SITE.maps} target="_blank" rel="noreferrer" className="flex items-start gap-4 group" data-testid="info-address">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 grid place-items-center"><MapPin className="w-5 h-5 text-[#D4AF37]" /></div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Visit us</div>
                  <div className="text-white text-sm group-hover:text-[#D4AF37] transition-colors">{SITE.address}</div>
                </div>
              </a>
              <div className="my-5 border-t border-white/5" />
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#D4AF37]/15 grid place-items-center"><Clock className="w-5 h-5 text-[#D4AF37]" /></div>
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">Hours</div>
                  {SITE.hours.map((h) => (
                    <div key={h.day} className="text-white text-sm">
                      <span className="text-white/60">{h.day}: </span>{h.time}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="rounded-3xl overflow-hidden ring-1 ring-[#D4AF37]/30 h-72"
              data-testid="map-embed"
            >
              <iframe
                title="Elite Fitness Studio Location"
                src={SITE.mapsEmbed}
                className="w-full h-full grayscale-[40%] hover:grayscale-0 transition-all"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrap>
  );
}
