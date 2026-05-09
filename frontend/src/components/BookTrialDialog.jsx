import React, { useState } from "react";
import axios from "axios";
import { format } from "date-fns";
import { Calendar as CalendarIcon, X, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const TIMES = ["6:00 AM", "7:00 AM", "8:00 AM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"];
const GOALS = ["Weight Loss", "Muscle Gain", "Body Recomposition", "General Fitness", "Flexibility & Mobility"];

export default function BookTrialDialog({ open, onOpenChange }) {
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", goal: "", plan_interest: "Monthly", notes: "" });
  const [loading, setLoading] = useState(false);

  const setField = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !date || !time) {
      toast.error("Please fill name, phone, date and time.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/bookings`, {
        ...form,
        preferred_date: format(date, "yyyy-MM-dd"),
        preferred_time: time,
      });
      toast.success("Trial booked! We'll WhatsApp you a confirmation soon.");
      onOpenChange(false);
      setForm({ name: "", email: "", phone: "", goal: "", plan_interest: "Monthly", notes: "" });
      setDate(null);
      setTime("");
    } catch (err) {
      toast.error("Failed to book. Please try again or call us.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-2xl bg-[#0f0f0f] border border-[#D4AF37]/40 text-white"
        data-testid="trial-dialog"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-3xl tracking-wide flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" /> Book Your <span className="text-gold-gradient">Free Trial</span>
          </DialogTitle>
          <DialogDescription className="text-white/65">
            One free session. No commitment. Walk in, train, decide.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 mt-2">
          <div>
            <label className="text-xs uppercase tracking-widest text-white/60">Name *</label>
            <input
              required
              value={form.name}
              onChange={setField("name")}
              data-testid="trial-name"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-widest text-white/60">Phone *</label>
            <input
              required
              value={form.phone}
              onChange={setField("phone")}
              data-testid="trial-phone"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs uppercase tracking-widest text-white/60">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={setField("email")}
              data-testid="trial-email"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
            />
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-white/60">Preferred date *</label>
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  data-testid="trial-date-trigger"
                  className="mt-2 w-full bg-black/40 border border-white/10 hover:border-[#D4AF37] rounded-xl px-4 py-3 text-left text-white flex items-center gap-2 transition-colors"
                >
                  <CalendarIcon className="w-4 h-4 text-[#D4AF37]" />
                  {date ? format(date, "PPP") : <span className="text-white/50">Pick a date</span>}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-[#141414] border border-[#D4AF37]/40" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(d) => d < new Date(new Date().toDateString())}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-white/60">Preferred time *</label>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              data-testid="trial-time"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
            >
              <option value="">Choose a slot</option>
              {TIMES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-white/60">Your goal</label>
            <select
              value={form.goal}
              onChange={setField("goal")}
              data-testid="trial-goal"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
            >
              <option value="">Select a goal</option>
              {GOALS.map((g) => <option key={g}>{g}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs uppercase tracking-widest text-white/60">Plan interest</label>
            <select
              value={form.plan_interest}
              onChange={setField("plan_interest")}
              data-testid="trial-plan"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors"
            >
              {["Monthly", "Quarterly", "Half-Yearly", "Annual", "Personal Training", "Not sure yet"].map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="text-xs uppercase tracking-widest text-white/60">Anything we should know?</label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={setField("notes")}
              data-testid="trial-notes"
              className="mt-2 w-full bg-black/40 border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-white outline-none transition-colors resize-none"
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap gap-3 mt-2">
            <button
              type="submit"
              disabled={loading}
              data-testid="trial-submit"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#D4AF37] text-black font-bold uppercase tracking-widest text-xs hover:bg-[#F3CB47] gold-glow transition-all disabled:opacity-60"
            >
              {loading ? "Booking..." : "Confirm Free Trial"}
            </button>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              data-testid="trial-cancel"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-white/15 text-white/70 hover:bg-white/5 transition-all uppercase tracking-widest text-xs"
            >
              <X className="w-4 h-4" /> Cancel
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
