import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import toast from 'react-hot-toast';

export default function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState(null);

  const validatePhone = (phone) => {
    const digits = phone.replace(/\D/g, '');
    return /^[\d\s()+.-]+$/.test(phone.trim()) && digits.length >= 7 && digits.length <= 15;
  };

  const buildMailtoHref = () => {
    const formEl = form.current;
    const name = formEl?.name?.value?.trim() || '';
    const email = formEl?.email?.value?.trim() || '';
    const tel = formEl?.tel?.value?.trim() || '';
    const message = formEl?.message?.value?.trim() || '';
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${tel}\n\nMessage:\n${message}`
    );
    return `mailto:singhsatyam.work@gmail.com?subject=${subject}&body=${body}`;
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSendError(null);
    const phone = form.current.tel.value;

    if (!validatePhone(phone)) {
      toast.error('Please enter a valid phone number (7–15 digits).');
      return;
    }

    setLoading(true);

    emailjs
      .sendForm(
        'service_hp2g208',
        'template_4qsm4ig',
        form.current,
        { publicKey: 'Gii9DShYKNoTg5lWf' }
      )
      .then(() => {
        toast.success('Message sent successfully!');
        setSendError(null);
        form.current.reset();
      })
      .catch((error) => {
        const detail = error?.text || error?.message || 'Unable to reach EmailJS.';
        const statusLabel = error?.status ? ` (HTTP ${error.status})` : '';
        console.error(`EmailJS error${statusLabel}:`, detail, error);
        setSendError({
          detail: `${detail}${statusLabel}`,
          mailtoHref: buildMailtoHref(),
        });
        toast.error(`Could not send via EmailJS: ${detail}`);
      })
      .finally(() => setLoading(false));
  };

  return (
    <section
      id="contact"
      className="scroll-mt-6 relative flex items-center justify-center bg-white dark:bg-gray-900 px-6 py-20 text-gray-900 dark:text-white max-w-7xl mx-auto"
    >
  <div className="max-w-6xl w-full">
    <div className="mb-12 text-center">
      <h2 className="text-4xl font-extrabold">Let’s Connect!</h2>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Have a project in mind or a role you'd like to discuss?
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-6 bg-gray-100 dark:bg-gray-800 sm:rounded-lg">
        <h2 className="text-2xl font-semibold">Get in touch</h2>
        <div className="mt-4 space-y-4">
          <p>📍 Mirzapur, Uttar Pradesh, 231306</p>
          <p>
            <a href="tel:+916306958806" className="hover:text-orange-700 dark:hover:text-orange-400 transition">
              📞 +91 6306958806
            </a>
          </p>
          <p>
            <a href="mailto:singhsatyam.work@gmail.com" className="hover:text-orange-700 dark:hover:text-orange-400 transition">
              📧 singhsatyam.work@gmail.com
            </a>
          </p>
        </div>
      </div>

      <form
        ref={form}
        onSubmit={sendEmail}
        className="flex flex-col p-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md"
      >
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              required
              className="w-full mt-2 py-3 px-3 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 placeholder-gray-400 font-semibold focus:border-orange-500 focus:outline-none"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className="w-full mt-4 py-3 px-3 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 placeholder-gray-400 font-semibold focus:border-orange-500 focus:outline-none"
            />
            <input
              type="tel"
              name="tel"
              placeholder="Phone Number"
              required
              className="w-full mt-4 py-3 px-3 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 placeholder-gray-400 font-semibold focus:border-orange-500 focus:outline-none"
            />
            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="w-full mt-4 py-3 px-3 rounded bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-100 placeholder-gray-400 font-semibold focus:border-orange-500 focus:outline-none"
            ></textarea>

            <button
              type="submit"
              disabled={loading}
              className={`mt-6 py-3 px-6 font-bold rounded-lg transition cursor-pointer ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed text-white'
                  : 'bg-orange-700 hover:bg-orange-600 text-white'
              }`}
            >
              {loading ? 'Sending...' : 'Submit'}
            </button>

            {sendError && (
              <div
                role="alert"
                className="mt-4 p-4 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-sm text-red-800 dark:text-red-200 space-y-2"
              >
                <p>
                  EmailJS failed: <span className="font-semibold">{sendError.detail}</span>
                </p>
                <a
                  href={sendError.mailtoHref}
                  className="inline-block font-semibold underline text-orange-700 dark:text-orange-400 hover:text-orange-600"
                >
                  Open in your email app instead →
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
